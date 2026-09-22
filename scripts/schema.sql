-- ============================================================
-- Schema: Undangan Pernikahan Bana & Mona
-- Database: Turso (LibSQL / SQLite)
-- ============================================================

-- Tabel RSVP & ucapan tamu
CREATE TABLE IF NOT EXISTS wishes (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL,
    attendance  TEXT    NOT NULL CHECK (attendance IN ('hadir', 'tidak_hadir', 'masih_ragu')),
    guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count >= 1 AND guest_count <= 20),
    message     TEXT    NOT NULL,
    created_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
    deleted_at  TEXT    NULL     DEFAULT NULL  -- soft delete: NULL = aktif, diisi = disembunyikan
);

CREATE INDEX IF NOT EXISTS idx_wishes_created_at ON wishes (created_at DESC);
-- Index deleted_at ditambahkan via migration (scripts/add-deleted-at.js)

-- Tabel foto galeri
CREATE TABLE IF NOT EXISTS photos (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    cloudinary_id   TEXT    NOT NULL UNIQUE,
    url             TEXT    NOT NULL,
    caption         TEXT    NOT NULL DEFAULT '',
    sort_order      INTEGER NOT NULL DEFAULT 0,
    created_at      TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_photos_sort_order ON photos (sort_order ASC, created_at DESC);

-- Tabel admin
CREATE TABLE IF NOT EXISTS admins (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    username        TEXT    NOT NULL UNIQUE,
    password_hash   TEXT    NOT NULL,
    created_at      TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

-- Tabel settings (key-value store)
CREATE TABLE IF NOT EXISTS settings (
    key         TEXT PRIMARY KEY,
    value       TEXT NOT NULL DEFAULT '',
    updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
