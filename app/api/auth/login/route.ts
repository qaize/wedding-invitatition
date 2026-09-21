// app/api/auth/login/route.ts

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db, { toRows, type Admin } from "@/lib/db";
import { signToken, COOKIE_NAME } from "@/lib/auth";
import { sanitizeString } from "@/lib/sanitize";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Sanitasi & length limit — mencegah DoS via oversized payload
    const usernameResult = sanitizeString(body?.username, {
      maxLen: 80, required: true, fieldName: "Username",
    });

    // Password: strip karakter berbahaya tapi JANGAN trim — spasi di password valid
    if (typeof body?.password !== "string" || body.password.length === 0) {
      return NextResponse.json({ error: "Username atau password tidak valid." }, { status: 400 });
    }
    const { stripDangerousChars } = await import("@/lib/sanitize");
    const cleanPassword = stripDangerousChars(body.password);
    if (cleanPassword.length === 0 || cleanPassword.length > 200) {
      return NextResponse.json({ error: "Username atau password tidak valid." }, { status: 400 });
    }

    if (!usernameResult.ok) {
      return NextResponse.json({ error: "Username atau password tidak valid." }, { status: 400 });
    }

    const result = await db.execute({
      sql:  "SELECT id, username, password_hash FROM admins WHERE username = ?",
      args: [usernameResult.value],
    });

    const admins = toRows<Admin>(result);
    if (admins.length === 0)
      return NextResponse.json({ error: "Username atau password salah." }, { status: 401 });

    const admin = admins[0];
    const valid = await bcrypt.compare(cleanPassword, admin.password_hash);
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
