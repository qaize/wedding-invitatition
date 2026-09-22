// app/api/wishes/all/route.ts
// GET /api/wishes/all — admin only, kembalikan semua wishes termasuk yang soft-deleted

import { NextResponse } from "next/server";
import db, { toRows } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const result = await db.execute(
      "SELECT id, name, attendance, guest_count, message, created_at, deleted_at FROM wishes ORDER BY created_at DESC"
    );
    return NextResponse.json({ wishes: toRows(result) });
  } catch (error) {
    console.error("[GET /api/wishes/all]", error);
    return NextResponse.json({ error: "Gagal mengambil data ucapan." }, { status: 500 });
  }
}
