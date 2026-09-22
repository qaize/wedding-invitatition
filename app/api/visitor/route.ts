// app/api/visitor/route.ts
// POST /api/visitor  — catat kunjungan baru (increment counter)
// GET  /api/visitor  — ambil jumlah total kunjungan (admin only)

import { NextRequest, NextResponse } from "next/server";
import db, { toRows } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

/** Ambil visitor count dari tabel settings */
async function getCount(): Promise<number> {
  const result = await db.execute(
    "SELECT value FROM settings WHERE key = 'visitor_count'"
  );
  const rows = toRows<{ value: string }>(result);
  return rows.length > 0 ? parseInt(rows[0].value, 10) || 0 : 0;
}

/** Increment visitor count atomically */
async function incrementCount(): Promise<number> {
  await db.execute(`
    INSERT INTO settings (key, value, updated_at)
    VALUES ('visitor_count', '1', strftime('%Y-%m-%dT%H:%M:%SZ','now'))
    ON CONFLICT(key) DO UPDATE SET
      value      = CAST(CAST(value AS INTEGER) + 1 AS TEXT),
      updated_at = strftime('%Y-%m-%dT%H:%M:%SZ','now')
  `);
  return getCount();
}

// POST — dipanggil saat tamu membuka cover (tanpa auth)
export async function POST() {
  try {
    const count = await incrementCount();
    return NextResponse.json({ count });
  } catch (err) {
    console.error("POST /api/visitor error:", err);
    return NextResponse.json({ error: "Gagal mencatat kunjungan." }, { status: 500 });
  }
}

// GET — hanya untuk admin
export async function GET(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    const count = await getCount();
    return NextResponse.json({ count });
  } catch (err) {
    console.error("GET /api/visitor error:", err);
    return NextResponse.json({ error: "Gagal mengambil data." }, { status: 500 });
  }
}
