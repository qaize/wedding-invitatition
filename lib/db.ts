// lib/db.ts
// Singleton Turso (LibSQL) client — aman digunakan di Next.js App Router

import { createClient } from "@libsql/client";

// Singleton pattern — mencegah koneksi baru saat hot-reload dev
declare global {
  // eslint-disable-next-line no-var
  var _tursoClient: ReturnType<typeof createClient> | undefined;
}

function createTursoClient() {
  const url   = process.env.TURSO_DATABASE_URL;
  const token = process.env.TURSO_AUTH_TOKEN;

  if (!url) throw new Error("TURSO_DATABASE_URL belum diset di .env.local");

  return createClient({ url, authToken: token });
}

const db: ReturnType<typeof createClient> =
  globalThis._tursoClient ?? (globalThis._tursoClient = createTursoClient());

export default db;

// ──────────────────────────────────────────────
// Helper: jalankan query dan kembalikan rows sebagai array objek
// LibSQL mengembalikan { columns, rows } — kita convert ke Record[]
// ──────────────────────────────────────────────
export function toRows<T = Record<string, unknown>>(
  result: Awaited<ReturnType<typeof db.execute>>
): T[] {
  return result.rows.map((row) => {
    const obj: Record<string, unknown> = {};
    result.columns.forEach((col, i) => {
      obj[col] = row[i];
    });
    return obj as T;
  });
}

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────
export interface Wish {
  id: number;
  name: string;
  attendance: "hadir" | "tidak_hadir" | "masih_ragu";
  guest_count: number;
  message: string;
  created_at: string;
}

export interface Photo {
  id: number;
  cloudinary_id: string;
  url: string;
  caption: string;
  sort_order: number;
  created_at: string;
}

export interface Admin {
  id: number;
  username: string;
  password_hash: string;
}

export type NewWish = Omit<Wish, "id" | "created_at">;
