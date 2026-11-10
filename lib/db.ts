// lib/db.ts
// Singleton Turso (LibSQL) client — aman digunakan di Next.js App Router

import { createClient } from "@libsql/client";
import { unstable_cache, revalidateTag } from "next/cache";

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

// ──────────────────────────────────────────────
// Settings
// ──────────────────────────────────────────────
export interface SettingsRow {
  key: string;
  value: string;
  updated_at: string;
}

const SETTINGS_CACHE_TAG = "settings";

/** Ambil semua settings sebagai Record<key, value> — di-cache 1 hari */
export const getAllSettings = unstable_cache(
  async (): Promise<Record<string, string>> => {
    const result = await db.execute("SELECT key, value FROM settings");
    const rows = toRows<{ key: string; value: string }>(result);
    return Object.fromEntries(rows.map((r) => [r.key, r.value]));
  },
  [SETTINGS_CACHE_TAG],
  { tags: [SETTINGS_CACHE_TAG], revalidate: 86400 }, // 1 hari
);

/** Invalidate cache settings — panggil setelah upsertSettings */
export function invalidateSettingsCache(): void {
  revalidateTag("fetch", SETTINGS_CACHE_TAG);
}

/** Upsert satu atau banyak settings */
export async function upsertSettings(entries: Record<string, string>): Promise<void> {
  for (const [key, value] of Object.entries(entries)) {
    await db.execute({
      sql: `INSERT INTO settings (key, value, updated_at)
            VALUES (?, ?, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
            ON CONFLICT(key) DO UPDATE SET
              value      = excluded.value,
              updated_at = excluded.updated_at`,
      args: [key, value],
    });
  }
}
