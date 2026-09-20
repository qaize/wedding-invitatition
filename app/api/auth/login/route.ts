// app/api/auth/login/route.ts

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db, { toRows, type Admin } from "@/lib/db";
import { signToken, COOKIE_NAME } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    if (!username || !password)
      return NextResponse.json({ error: "Username dan password wajib diisi." }, { status: 400 });

    const result = await db.execute({
      sql:  "SELECT id, username, password_hash FROM admins WHERE username = ?",
      args: [username.trim()],
    });

    const admins = toRows<Admin>(result);
    if (admins.length === 0)
      return NextResponse.json({ error: "Username atau password salah." }, { status: 401 });

    const admin = admins[0];
    const valid = await bcrypt.compare(password, admin.password_hash);
    if (!valid)
      return NextResponse.json({ error: "Username atau password salah." }, { status: 401 });

    const token = await signToken({ id: admin.id, username: admin.username });

    const response = NextResponse.json({ ok: true });
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure:   process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge:   60 * 60 * 8,
      path:     "/",
    });

    return response;
  } catch (error) {
    console.error("[POST /api/auth/login]", error);
    return NextResponse.json({ error: "Terjadi kesalahan server." }, { status: 500 });
  }
}
