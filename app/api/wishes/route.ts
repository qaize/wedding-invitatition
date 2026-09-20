// app/api/wishes/route.ts

import { NextRequest, NextResponse } from "next/server";
import db, { toRows, type NewWish } from "@/lib/db";

// GET /api/wishes
export async function GET() {
  try {
    const result = await db.execute(
      "SELECT id, name, attendance, guest_count, message, created_at FROM wishes ORDER BY created_at DESC"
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

    if (!name?.trim())
      return NextResponse.json({ error: "Nama tidak boleh kosong." }, { status: 400 });

    if (!["hadir", "tidak_hadir", "masih_ragu"].includes(attendance ?? ""))
      return NextResponse.json({ error: "Status kehadiran tidak valid." }, { status: 400 });

    if (!message?.trim())
      return NextResponse.json({ error: "Pesan ucapan tidak boleh kosong." }, { status: 400 });

    const guestCount = Math.min(20, Math.max(1, Number(guest_count) || 1));
    const sanitizedName    = name.trim().substring(0, 150);
    const sanitizedMessage = message.trim().substring(0, 1000);

    const result = await db.execute({
      sql:  "INSERT INTO wishes (name, attendance, guest_count, message) VALUES (?, ?, ?, ?) RETURNING id, name, attendance, guest_count, message, created_at",
      args: [sanitizedName, attendance!, guestCount, sanitizedMessage],
    });

    return NextResponse.json({ wish: toRows(result)[0] }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/wishes]", error);
    return NextResponse.json({ error: "Gagal menyimpan ucapan." }, { status: 500 });
  }
}
