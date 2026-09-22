// app/api/wishes/[id]/route.ts
// DELETE /api/wishes/:id — soft delete (set deleted_at)
// PATCH  /api/wishes/:id — restore (clear deleted_at)
// Keduanya admin only

import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  return null;
}

function parseId(raw: string) {
  const id = parseInt(raw, 10);
  return isNaN(id) || id <= 0 ? null : id;
}

// Soft delete
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authErr = await requireAdmin();
  if (authErr) return authErr;

  const { id: rawId } = await params;
  const id = parseId(rawId);
  if (!id) return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });

  const result = await db.execute({
    sql:  `UPDATE wishes
           SET deleted_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
           WHERE id = ? AND deleted_at IS NULL`,
    args: [id],
  });

  if (result.rowsAffected === 0) {
    return NextResponse.json({ error: "RSVP tidak ditemukan atau sudah disembunyikan." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

// Restore
export async function PATCH(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authErr = await requireAdmin();
  if (authErr) return authErr;

  const { id: rawId } = await params;
  const id = parseId(rawId);
  if (!id) return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });

  const result = await db.execute({
    sql:  "UPDATE wishes SET deleted_at = NULL WHERE id = ? AND deleted_at IS NOT NULL",
    args: [id],
  });

  if (result.rowsAffected === 0) {
    return NextResponse.json({ error: "RSVP tidak ditemukan atau sudah aktif." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
