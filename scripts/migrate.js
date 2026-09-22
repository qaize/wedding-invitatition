// scripts/migrate.js
// Jalankan: node scripts/migrate.js
// - Buat tabel di Turso (LibSQL)
// - Seed akun admin default

const { createClient } = require("@libsql/client");
const bcrypt = require("bcryptjs");
const fs = require("fs");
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

const DB_URL = process.env.TURSO_DATABASE_URL;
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

// Jalankan ALTER TABLE untuk kolom yang mungkin belum ada di DB existing
async function runMigrations() {
  const migrations = [
    // v1 — soft delete wishes
    {
      check: "SELECT 1 FROM pragma_table_info('wishes') WHERE name = 'deleted_at'",
      sql:   "ALTER TABLE wishes ADD COLUMN deleted_at TEXT NULL DEFAULT NULL",
      label: "wishes.deleted_at",
    },
  ];

  console.log("🔄 Menjalankan migrations...");
  for (const m of migrations) {
    const exists = await db.execute(m.check);
    if (exists.rows.length === 0) {
      await db.execute(m.sql);
      console.log(`   ✅ Migrasi diterapkan: ${m.label}`);
    } else {
      console.log(`   ⏭️  Sudah ada: ${m.label}`);
    }
  }
}

async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const result = await db.execute({
    sql: "SELECT 1 FROM admins WHERE username = ?",
    args: [username],
  });

  if (result.rows.length === 0) {
    const hash = await bcrypt.hash(password, 12);
    await db.execute({
      sql: "INSERT INTO admins (username, password_hash) VALUES (?, ?)",
      args: [username, hash],
    });
    console.log(`✅ Admin default dibuat:`);
    console.log(`   ⚠️  Segera ganti password setelah login pertama!`);
  } else {
    console.log(`ℹ️  Admin "${username}" sudah ada.`);
  }
}

async function seedSettings() {
  const defaults = [
    // Mempelai Wanita
    ["bride_nickname",        "Mona"],
    ["bride_fullname",        "Mona Fioni, S.T."],
    ["bride_father",          "Jhoni Gunawan"],
    ["bride_mother",          "Fivi Sumanti"],
    ["bride_mother_deceased", "0"],
    ["bride_photo_url",       ""],
    // Mempelai Pria
    ["groom_nickname",        "Bana"],
    ["groom_fullname",        "Ikhwani Syahbana, S.T."],
    ["groom_father",          "Suriansah Taufik"],
    ["groom_mother",          "Nurkhasanah"],
    ["groom_mother_deceased", "1"],
    ["groom_photo_url",       ""],
    // Acara
    ["wedding_day",           "Jum'at"],
    ["wedding_date",          "11 Desember 2026"],
    ["wedding_date_iso",      "2026-12-11"],
    ["akad_time",             "08.00 – 10.00 WIB"],
    ["resepsi_time",          "10.00 – 21.00 WIB"],
    ["akad_venue",            "Masjid Raya Baiturrahmah"],
    ["akad_address",          "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154"],
    ["akad_maps_url",         "https://maps.google.com/?q=Masjid+Raya+Baiturrahmah+Padang"],
    ["resepsi_venue",         "Gedung Serbaguna Minang Fantasi"],
    ["resepsi_address",       "Jl. Prof. Dr. Hamka No. 5, Tabing, Koto Tangah, Kota Padang, Sumatera Barat 25172"],
    ["resepsi_maps_url",      "https://maps.google.com/?q=Gedung+Minang+Fantasi+Padang"],
    // Kisah Cinta (JSON array)
    ["love_story",            JSON.stringify([
      { year: "2019", title: "Awal Pertemuan",    icon: "🌱", text: "Kami pertama kali bertemu di sebuah acara kampus di Padang. Sebuah percakapan singkat yang ternyata menjadi awal dari segalanya." },
      { year: "2021", title: "Menjalin Hubungan", icon: "💙", text: "Setelah saling mengenal lebih dalam, kami memutuskan untuk melangkah bersama, saling menguatkan dalam suka dan duka." },
      { year: "2025", title: "Lamaran",           icon: "💍", text: "Dengan restu kedua keluarga, kami mengikat janji dalam prosesi lamaran yang penuh haru dan kebahagiaan." },
      { year: "2026", title: "Menuju Pelaminan",  icon: "👰", text: "Kini kami siap menyempurnakan separuh agama, memohon doa restu dari keluarga dan sahabat tercinta." },
    ])],
  ];

  for (const [key, value] of defaults) {
    const existing = await db.execute({ sql: "SELECT 1 FROM settings WHERE key = ?", args: [key] });
    if (existing.rows.length === 0) {
      await db.execute({ sql: "INSERT INTO settings (key, value) VALUES (?, ?)", args: [key, value] });
    }
  }
  console.log("✅ Settings default berhasil di-seed.");
}

async function main() {
  try {
    await runSchema();
    await runMigrations();
    await seedAdmin();
    await seedSettings();
    console.log("\n🎉 Setup database Turso selesai!");
    console.log(`   Login admin: http://localhost:3000/admin/login\n`);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
}

main();
