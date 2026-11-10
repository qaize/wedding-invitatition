// app/api/settings/upload-photo/route.ts
// POST /api/settings/upload-photo
// Upload foto mempelai ke Cloudinary, simpan URL ke settings
// Body: FormData dengan field "file" (image) dan "target" ("bride" | "groom")

import { NextRequest, NextResponse } from "next/server";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { upsertSettings, invalidateSettingsCache } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const form = await req.formData();
    const file   = form.get("file") as File | null;
    const target = form.get("target") as string | null;

    if (!file) {
      return NextResponse.json({ error: "Field 'file' wajib diisi." }, { status: 400 });
    }
    if (target !== "bride" && target !== "groom") {
      return NextResponse.json({ error: "Field 'target' harus 'bride' atau 'groom'." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadToCloudinary(buffer, {
      folder:    "wedding/couple",
      public_id: `${target}_photo`,
      transformation: [
        { width: 600, height: 600, crop: "fill", gravity: "face" },
        { quality: "auto:good" },
        { fetch_format: "auto" },
      ],
    });

    const settingKey = target === "bride" ? "bride_photo_url" : "groom_photo_url";
    await upsertSettings({ [settingKey]: result.secure_url });
    invalidateSettingsCache();

    return NextResponse.json({ url: result.secure_url });
  } catch (err) {
    console.error("POST /api/settings/upload-photo error:", err);
    return NextResponse.json({ error: "Upload gagal." }, { status: 500 });
  }
}
