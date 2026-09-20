// lib/auth.ts
// Utility JWT untuk autentikasi admin menggunakan jose (Edge-compatible)

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_token";
const EXPIRES_IN  = "8h"; // token berlaku 8 jam

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET harus diset minimal 32 karakter di .env.local");
  }
  return new TextEncoder().encode(secret);
}

// ──────────────────────────────────────────────
// Buat token JWT baru
// ──────────────────────────────────────────────
export async function signToken(payload: { id: number; username: string }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(EXPIRES_IN)
    .sign(getSecret());
}

// ──────────────────────────────────────────────
// Verifikasi token JWT
// ──────────────────────────────────────────────
export async function verifyToken(token: string) {
  const { payload } = await jwtVerify(token, getSecret());
  return payload as { id: number; username: string; iat: number; exp: number };
}

// ──────────────────────────────────────────────
// Ambil session admin dari cookie (Server Component / Route Handler)
// ──────────────────────────────────────────────
export async function getAdminSession() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;
    return await verifyToken(token);
  } catch {
    return null;
  }
}

export { COOKIE_NAME };
