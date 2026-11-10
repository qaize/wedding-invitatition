// app/api/settings/upload-appreciation/route.ts
// POST /api/settings/upload-appreciation
// Upload foto appreciation ke Cloudinary, simpan URL ke settings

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
    const file = form.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "Field 'file' wajib diisi." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadToCloudinary(buffer, {
      folder:    "wedding/appreciation",
      public_id: "appreciation_photo",
      transformation: [
        { width: 800, height: 800, crop: "limit" },
        { quality: "auto:good" },
        { fetch_format: "auto" },
      ],
    });

    await upsertSettings({ appreciation_photo_url: result.secure_url });
    invalidateSettingsCache();

    return NextResponse.json({ url: result.secure_url });
  } catch (err) {
    console.error("POST /api/settings/upload-appreciation error:", err);
    return NextResponse.json({ error: "Upload gagal." }, { status: 500 });
  }
}
