// app/api/wishes/all/route.ts
// GET /api/wishes/all — admin only, server-side pagination
// Query params:
//   page  = halaman (default 1)
//   limit = baris per halaman (default 10)
//   show_hidden = "1" untuk ikutkan deleted wishes (default "0")

import { NextRequest, NextResponse } from "next/server";
import db, { toRows } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { searchParams } = req.nextUrl;
    const page        = Math.max(1, parseInt(searchParams.get("page")  ?? "1",  10));
    const limit       = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") ?? "10", 10)));
    const showHidden  = searchParams.get("show_hidden") === "1";
    const offset      = (page - 1) * limit;

    // WHERE clause berdasarkan filter
    const whereClause = showHidden ? "" : "WHERE deleted_at IS NULL";

    // Total count (untuk pagination controls)
    const countResult = await db.execute(
      `SELECT COUNT(*) as total FROM wishes ${whereClause}`
    );
    const total = Number(toRows<{ total: number }>(countResult)[0]?.total ?? 0);

    // Data halaman ini
    const result = await db.execute({
      sql: `SELECT id, name, attendance, guest_count, message, created_at, deleted_at
            FROM wishes
            ${whereClause}
            ORDER BY created_at DESC
            LIMIT ? OFFSET ?`,
      args: [limit, offset],
    });

    // Stats keseluruhan (untuk dashboard badges — tidak terpengaruh pagination)
    const statsResult = await db.execute(
      `SELECT
         SUM(CASE WHEN attendance = 'hadir'       AND deleted_at IS NULL THEN 1 ELSE 0 END) as hadir,
         SUM(CASE WHEN attendance = 'tidak_hadir' AND deleted_at IS NULL THEN 1 ELSE 0 END) as tidak_hadir,
         SUM(CASE WHEN attendance = 'masih_ragu'  AND deleted_at IS NULL THEN 1 ELSE 0 END) as masih_ragu,
         SUM(CASE WHEN attendance = 'hadir'       AND deleted_at IS NULL THEN COALESCE(guest_count, 1) ELSE 0 END) as total_tamu,
         COUNT(*) as total_all,
         SUM(CASE WHEN deleted_at IS NOT NULL THEN 1 ELSE 0 END) as total_hidden
       FROM wishes`
    );
    const stats = toRows<Record<string, unknown>>(statsResult)[0] ?? {};

    return NextResponse.json({
      wishes:  toRows(result),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      stats: {
        hadir:        Number(stats.hadir        ?? 0),
        tidak_hadir:  Number(stats.tidak_hadir  ?? 0),
        masih_ragu:   Number(stats.masih_ragu   ?? 0),
        total_tamu:   Number(stats.total_tamu   ?? 0),
        total_all:    Number(stats.total_all    ?? 0),
        total_hidden: Number(stats.total_hidden ?? 0),
      },
    });
  } catch (error) {
    console.error("[GET /api/wishes/all]", error);
    return NextResponse.json({ error: "Gagal mengambil data ucapan." }, { status: 500 });
  }
}
