// app/api/photos/route.ts

import { NextRequest, NextResponse } from "next/server";
import db, { toRows } from "@/lib/db";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { getAdminSession } from "@/lib/auth";

// GET /api/photos — publik
export async function GET() {
  try {
    const result = await db.execute(
      "SELECT id, cloudinary_id, url, caption, sort_order, created_at FROM photos ORDER BY sort_order ASC, created_at DESC"
    );
    return NextResponse.json({ photos: toRows(result) });
  } catch (error) {
    console.error("[GET /api/photos]", error);
    return NextResponse.json({ error: "Gagal mengambil data foto." }, { status: 500 });
  }
}

// POST /api/photos — admin only
export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    const formData = await request.formData();
    const file    = formData.get("file") as File | null;
    const rawCaption = formData.get("caption");

    if (!file)
      return NextResponse.json({ error: "File foto wajib diunggah." }, { status: 400 });
    if (!file.type.startsWith("image/"))
      return NextResponse.json({ error: "Hanya file gambar yang diizinkan." }, { status: 400 });
    if (file.size > 10 * 1024 * 1024)
      return NextResponse.json({ error: "Ukuran file maksimal 10MB." }, { status: 400 });

    // Sanitasi caption
    const { sanitizeString } = await import("@/lib/sanitize");
    const captionResult = sanitizeString(rawCaption, { maxLen: 200, required: false, fieldName: "Caption" });
    if (!captionResult.ok)
      return NextResponse.json({ error: captionResult.error }, { status: 400 });

    const buffer   = Buffer.from(await file.arrayBuffer());
    const uploaded = await uploadToCloudinary(buffer, { folder: "wedding/gallery" });

    // Hitung sort_order berikutnya
    const maxResult = await db.execute(
      "SELECT COALESCE(MAX(sort_order), -1) + 1 AS next_order FROM photos"
    );
    const sortOrder = Number(toRows(maxResult)[0]?.next_order ?? 0);

    const result = await db.execute({
      sql:  "INSERT INTO photos (cloudinary_id, url, caption, sort_order) VALUES (?, ?, ?, ?) RETURNING id, cloudinary_id, url, caption, sort_order, created_at",
      args: [uploaded.public_id, uploaded.secure_url, captionResult.value, sortOrder],
    });

    return NextResponse.json({ photo: toRows(result)[0] }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/photos]", error);
    return NextResponse.json({ error: "Gagal mengunggah foto." }, { status: 500 });
  }
}
