// app/api/wishes/route.ts

import { NextRequest, NextResponse } from "next/server";
import db, { toRows, type NewWish } from "@/lib/db";
import { sanitizeString, sanitizeInt } from "@/lib/sanitize";

// GET /api/wishes
// - Selalu filter deleted_at IS NULL untuk request publik
// - Admin dashboard fetch langsung semua via admin tab (tidak pakai endpoint ini)
export async function GET() {
  try {
    const result = await db.execute(
      "SELECT id, name, attendance, guest_count, message, created_at FROM wishes WHERE deleted_at IS NULL ORDER BY created_at DESC"
    );
    return NextResponse.json({ wishes: toRows(result) });
  } catch (error) {
    console.error("[GET /api/wishes]", error);
    return NextResponse.json({ error: "Gagal mengambil data ucapan." }, { status: 500 });
  }
}

// POST /api/wishes
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, attendance, guest_count, message } = body as Partial<NewWish>;

    // Sanitasi & validasi name
    const nameResult = sanitizeString(name, { maxLen: 150, required: true, fieldName: "Nama" });
    if (!nameResult.ok)
      return NextResponse.json({ error: nameResult.error }, { status: 400 });

    // Validasi attendance (whitelist enum)
    const VALID_ATTENDANCE = ["hadir", "tidak_hadir", "masih_ragu"] as const;
    if (!VALID_ATTENDANCE.includes(attendance as typeof VALID_ATTENDANCE[number]))
      return NextResponse.json({ error: "Status kehadiran tidak valid." }, { status: 400 });

    // Sanitasi & validasi message
    const msgResult = sanitizeString(message, { maxLen: 1000, required: true, fieldName: "Pesan ucapan" });
    if (!msgResult.ok)
      return NextResponse.json({ error: msgResult.error }, { status: 400 });

    // Sanitasi guest_count
    const guestCount = sanitizeInt(guest_count, { min: 1, max: 20, defaultVal: 1 });

    const result = await db.execute({
      sql:  "INSERT INTO wishes (name, attendance, guest_count, message) VALUES (?, ?, ?, ?) RETURNING id, name, attendance, guest_count, message, created_at",
      args: [nameResult.value, attendance!, guestCount, msgResult.value],
    });

    return NextResponse.json({ wish: toRows(result)[0] }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/wishes]", error);
    return NextResponse.json({ error: "Gagal menyimpan ucapan." }, { status: 500 });
  }
}
