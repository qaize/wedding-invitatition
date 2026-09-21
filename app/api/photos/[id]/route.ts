// app/api/photos/[id]/route.ts

import { NextRequest, NextResponse } from "next/server";
import db, { toRows } from "@/lib/db";
import { deleteFromCloudinary } from "@/lib/cloudinary";
import { getAdminSession } from "@/lib/auth";

// DELETE /api/photos/[id]
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const { id } = await params;
  const photoId = parseInt(id, 10);
  if (isNaN(photoId))
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });

  try {
    const result = await db.execute({
      sql:  "SELECT cloudinary_id FROM photos WHERE id = ?",
      args: [photoId],
    });

    const rows = toRows<{ cloudinary_id: string }>(result);
    if (rows.length === 0)
      return NextResponse.json({ error: "Foto tidak ditemukan." }, { status: 404 });

    await db.execute({ sql: "DELETE FROM photos WHERE id = ?", args: [photoId] });

    await deleteFromCloudinary(rows[0].cloudinary_id).catch((err) =>
      console.warn("[DELETE photo] Cloudinary delete failed:", err.message)
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[DELETE /api/photos/:id]", error);
    return NextResponse.json({ error: "Gagal menghapus foto." }, { status: 500 });
  }
}

// PATCH /api/photos/[id] — update caption
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const { id } = await params;
  const photoId = parseInt(id, 10);
  if (isNaN(photoId) || photoId <= 0)
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });

  try {
    const body = await request.json();

    // Sanitasi caption — opsional, maks 200 karakter
    const { sanitizeString } = await import("@/lib/sanitize");
    const captionResult = sanitizeString(body?.caption, { maxLen: 200, required: false, fieldName: "Caption" });
    if (!captionResult.ok)
      return NextResponse.json({ error: captionResult.error }, { status: 400 });

    const result = await db.execute({
      sql:  "UPDATE photos SET caption = ? WHERE id = ? RETURNING id, caption",
      args: [captionResult.value, photoId],
    });

    const rows = toRows(result);
    if (rows.length === 0)
      return NextResponse.json({ error: "Foto tidak ditemukan." }, { status: 404 });

    return NextResponse.json({ photo: rows[0] });
  } catch (error) {
    console.error("[PATCH /api/photos/:id]", error);
    return NextResponse.json({ error: "Gagal update caption." }, { status: 500 });
  }
}
