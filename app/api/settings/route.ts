// app/api/settings/route.ts
// GET  /api/settings        — ambil semua settings (public, untuk SSR komponen)
// PUT  /api/settings        — update settings (admin only)

import { NextRequest, NextResponse } from "next/server";
import { getAllSettings, upsertSettings } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    const settings = await getAllSettings();
    return NextResponse.json({ settings });
  } catch (err) {
    console.error("GET /api/settings error:", err);
    return NextResponse.json({ error: "Gagal mengambil settings." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const body = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Body harus berupa object key-value." }, { status: 400 });
    }

    // Pastikan semua value adalah string
    const entries: Record<string, string> = {};
    for (const [key, val] of Object.entries(body)) {
      if (typeof val !== "string") {
        return NextResponse.json({ error: `Value untuk key "${key}" harus string.` }, { status: 400 });
      }
      entries[key] = val;
    }

    await upsertSettings(entries);
    const updated = await getAllSettings();
    return NextResponse.json({ settings: updated });
  } catch (err) {
    console.error("PUT /api/settings error:", err);
    return NextResponse.json({ error: "Gagal menyimpan settings." }, { status: 500 });
  }
}
