// scripts/migrate.js
// Jalankan: node scripts/migrate.js
// - Buat tabel di Turso (LibSQL)
// - Seed akun admin default

const { createClient } = require("@libsql/client");
const bcrypt = require("bcryptjs");
const fs   = require("fs");
const path = require("path");

// Load .env.local manual (tanpa dotenv)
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

const DB_URL   = process.env.TURSO_DATABASE_URL;
const DB_TOKEN = process.env.TURSO_AUTH_TOKEN;

if (!DB_URL) {
  console.error("❌ TURSO_DATABASE_URL belum diset di .env.local");
  process.exit(1);
}

const db = createClient({ url: DB_URL, authToken: DB_TOKEN });

async function runSchema() {
  const sql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf-8");

  // Pisahkan per statement (titik koma)
  const statements = sql
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  console.log(`🔄 Menjalankan ${statements.length} statement schema...`);
  for (const stmt of statements) {
    await db.execute(stmt);
  }
  console.log("✅ Schema berhasil dijalankan.");
}

async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const result = await db.execute({
    sql:  "SELECT 1 FROM admins WHERE username = ?",
    args: [username],
  });

  if (result.rows.length === 0) {
    const hash = await bcrypt.hash(password, 12);
    await db.execute({
      sql:  "INSERT INTO admins (username, password_hash) VALUES (?, ?)",
      args: [username, hash],
    });
    console.log(`✅ Admin default dibuat:`);
    console.log(`   Username : ${username}`);
    console.log(`   Password : ${password}`);
    console.log(`   ⚠️  Segera ganti password setelah login pertama!`);
  } else {
    console.log(`ℹ️  Admin "${username}" sudah ada.`);
  }
}

async function main() {
  try {
    await runSchema();
    await seedAdmin();
    console.log("\n🎉 Setup database Turso selesai!");
    console.log(`   Login admin: http://localhost:3000/admin/login\n`);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
}

main();
