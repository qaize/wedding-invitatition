// app/api/settings/upload-photos/route.ts
// POST /api/settings/upload-photos
// Upload beberapa foto tambahan mempelai ke Cloudinary, append URL ke array di settings.
// Body: FormData dengan field "files" (multiple image) dan "target" ("bride" | "groom")

import { NextRequest, NextResponse } from "next/server";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { upsertSettings, getAllSettings, invalidateSettingsCache } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const form = await req.formData();
    const target = form.get("target") as string | null;
    const files  = form.getAll("files").filter((f): f is File => f instanceof File);

    if (target !== "bride" && target !== "groom") {
      return NextResponse.json(
        { error: "Field 'target' harus 'bride' atau 'groom'." },
        { status: 400 }
      );
    }

    if (files.length === 0) {
      return NextResponse.json(
        { error: "Field 'files' wajib berisi minimal satu file." },
        { status: 400 }
      );
    }

    // Validasi MIME type — hanya image yang diizinkan
    const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json(
          { error: `File "${file.name}" bukan format gambar yang didukung (JPEG, PNG, WebP, GIF).` },
          { status: 400 }
        );
      }
      // Max 10MB per file
      if (file.size > 10 * 1024 * 1024) {
        return NextResponse.json(
          { error: `File "${file.name}" terlalu besar. Maksimal 10MB per file.` },
          { status: 400 }
        );
      }
    }

    // Upload tiap file ke Cloudinary (rasio 3:4)
    const timestamp = Date.now();
    const newUrls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const buffer = Buffer.from(await files[i].arrayBuffer());
      const result = await uploadToCloudinary(buffer, {
        folder:    "wedding/couple",
        public_id: `${target}_photo_${timestamp}_${i}`,
        transformation: [
          { width: 800, height: 1067, crop: "fill", gravity: "face" },
          { quality: "auto:good" },
          { fetch_format: "auto" },
        ],
      });
      newUrls.push(result.secure_url);
    }

    // Ambil array existing dari DB
    const settingKey = target === "bride" ? "bride_photos" : "groom_photos";
    const all = await getAllSettings();
    let existing: string[] = [];
    try {
      const parsed = JSON.parse(all[settingKey] ?? "[]");
      existing = Array.isArray(parsed) ? parsed : [];
    } catch {
      existing = [];
    }

    // Append URL baru
    const merged = [...existing, ...newUrls];
    await upsertSettings({ [settingKey]: JSON.stringify(merged) });
    invalidateSettingsCache();

    return NextResponse.json({ urls: merged });
  } catch (err) {
    console.error("POST /api/settings/upload-photos error:", err);
    return NextResponse.json({ error: "Upload gagal." }, { status: 500 });
  }
}
