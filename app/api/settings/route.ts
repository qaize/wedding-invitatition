// app/api/settings/route.ts
// GET  /api/settings        — ambil semua settings (public, untuk SSR komponen)
// PUT  /api/settings        — update settings (admin only)

import { NextRequest, NextResponse } from "next/server";
import { getAllSettings, upsertSettings, invalidateSettingsCache } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { sanitizeSettingsPayload } from "@/lib/sanitize";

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
    const result = sanitizeSettingsPayload(body);

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    await upsertSettings(result.entries);
    invalidateSettingsCache();
    const updated = await getAllSettings();
    return NextResponse.json({ settings: updated });
  } catch (err) {
    console.error("PUT /api/settings error:", err);
    return NextResponse.json({ error: "Gagal menyimpan settings." }, { status: 500 });
  }
}
