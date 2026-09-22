// scripts/add-deleted-at.js
// One-time migration: tambah kolom deleted_at ke tabel wishes
// Jalankan: node scripts/add-deleted-at.js

const { createClient } = require("@libsql/client");
const fs = require("fs");
const path = require("path");

const envPath = path.join(__dirname, "../.env.local");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf-8").split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    const val = trimmed.slice(idx + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const db = createClient({
  url:       process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function main() {
  // 1. Cek apakah kolom sudah ada
  const info = await db.execute("PRAGMA table_info(wishes)");
  const cols = info.rows.map((r) => r[1]); // column index 1 = name
  console.log("Kolom saat ini:", cols.join(", "));

  if (cols.includes("deleted_at")) {
    console.log("ℹ️  Kolom deleted_at sudah ada, tidak perlu migrasi.");
  } else {
    await db.execute("ALTER TABLE wishes ADD COLUMN deleted_at TEXT NULL DEFAULT NULL");
    console.log("✅ Kolom deleted_at berhasil ditambahkan.");
  }

  // 2. Buat index (IF NOT EXISTS = aman dijalankan berulang)
  await db.execute("CREATE INDEX IF NOT EXISTS idx_wishes_deleted_at ON wishes (deleted_at)");
  console.log("✅ Index idx_wishes_deleted_at siap.");
}

main().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});
