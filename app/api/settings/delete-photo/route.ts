// app/api/settings/delete-photo/route.ts
// DELETE /api/settings/delete-photo
// Hapus satu URL foto tambahan mempelai dari array di settings + coba hapus dari Cloudinary.
// Body JSON: { target: "bride" | "groom", url: string }

import { NextRequest, NextResponse } from "next/server";
import { deleteFromCloudinary } from "@/lib/cloudinary";
import { upsertSettings, getAllSettings, invalidateSettingsCache } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

/**
 * Ekstrak public_id Cloudinary dari secure_url.
 * Contoh: https://res.cloudinary.com/demo/image/upload/v123/wedding/couple/bride_photo_1.jpg
 *   → wedding/couple/bride_photo_1
 */
function extractPublicId(url: string): string | null {
  try {
    const u = new URL(url);
    const parts = u.pathname.split("/");
    const uploadIdx = parts.indexOf("upload");
    if (uploadIdx === -1) return null;

    // Ambil segmen setelah "upload", buang versi (v123...) jika ada
    let rest = parts.slice(uploadIdx + 1);
    if (rest.length && /^v\d+$/.test(rest[0])) {
      rest = rest.slice(1);
    }
    if (rest.length === 0) return null;

    const joined = rest.join("/");
    // Buang ekstensi file
    return joined.replace(/\.[^/.]+$/, "");
  } catch {
    return null;
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Body harus berupa JSON valid." }, { status: 400 });
    }

    const { target, url } = (body ?? {}) as { target?: unknown; url?: unknown };

    if (target !== "bride" && target !== "groom") {
      return NextResponse.json(
        { error: "Field 'target' harus 'bride' atau 'groom'." },
        { status: 400 }
      );
    }
    if (typeof url !== "string" || url.length === 0) {
      return NextResponse.json(
        { error: "Field 'url' wajib berupa string." },
        { status: 400 }
      );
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

    // Hapus URL dari array
    const updated = existing.filter((u) => u !== url);
    await upsertSettings({ [settingKey]: JSON.stringify(updated) });
    invalidateSettingsCache();

    // Coba hapus dari Cloudinary — jika gagal, tidak masalah
    const publicId = extractPublicId(url);
    if (publicId) {
      try {
        await deleteFromCloudinary(publicId);
      } catch (e) {
        console.warn("Gagal hapus dari Cloudinary (diabaikan):", e);
      }
    }

    return NextResponse.json({ urls: updated });
  } catch (err) {
    console.error("DELETE /api/settings/delete-photo error:", err);
    return NextResponse.json({ error: "Gagal menghapus foto." }, { status: 500 });
  }
}
