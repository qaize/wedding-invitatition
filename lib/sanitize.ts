// lib/sanitize.ts
// Centralized input sanitization utilities
// SQL injection sudah ditangani di level driver (parameterized queries via LibSQL).
// File ini fokus pada: strip karakter berbahaya, length limits, whitelist validation.

// ──────────────────────────────────────────────
// Tipe
// ──────────────────────────────────────────────

/** Hasil sanitasi dengan flag valid */
export interface SanitizeResult<T> {
  ok:    boolean;
  value: T;
  error: string | null;
}

// ──────────────────────────────────────────────
// Primitif
// ──────────────────────────────────────────────

/**
 * Strip null bytes, karakter kontrol (kecuali tab, newline, carriage return),
 * dan karakter Unicode bidirectional override yang bisa dipakai untuk spoofing.
 */
export function stripDangerousChars(input: string): string {
  return input
    // Null bytes
    .replace(/\x00/g, "")
    // Karakter kontrol C0 kecuali \t (9), \n (10), \r (13)
    .replace(/[\x01-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    // Unicode bidirectional override (RLO, LRO, RLE, LRE, PDF, RLI, LRI, FSI, PDI)
    .replace(/[\u202A-\u202E\u2066-\u2069]/g, "")
    // Zero-width characters yang dipakai untuk obfuscation
    .replace(/[\u200B-\u200D\uFEFF]/g, "");
}

/**
 * Sanitasi string umum: strip karakter berbahaya + trim + length limit.
 */
export function sanitizeString(
  input: unknown,
  { maxLen = 500, required = false, fieldName = "field" }: {
    maxLen?:   number;
    required?: boolean;
    fieldName?: string;
  } = {}
): SanitizeResult<string> {
  if (typeof input !== "string") {
    if (required) return { ok: false, value: "", error: `${fieldName} harus berupa teks.` };
    return { ok: true, value: "", error: null };
  }

  const cleaned = stripDangerousChars(input).trim();

  if (required && cleaned.length === 0) {
    return { ok: false, value: "", error: `${fieldName} tidak boleh kosong.` };
  }

  if (cleaned.length > maxLen) {
    return {
      ok: false,
      value: cleaned.substring(0, maxLen),
      error: `${fieldName} maksimal ${maxLen} karakter.`,
    };
  }

  return { ok: true, value: cleaned, error: null };
}

/**
 * Sanitasi integer: clamping ke range min–max.
 */
export function sanitizeInt(
  input: unknown,
  { min = 0, max = Number.MAX_SAFE_INTEGER, defaultVal = min }: {
    min?:        number;
    max?:        number;
    defaultVal?: number;
  } = {}
): number {
  const n = parseInt(String(input), 10);
  if (isNaN(n)) return defaultVal;
  return Math.min(max, Math.max(min, n));
}

// ──────────────────────────────────────────────
// Whitelist settings keys yang boleh di-upsert
// ──────────────────────────────────────────────

const ALLOWED_SETTINGS_KEYS = new Set([
  "bride_nickname", "bride_fullname", "bride_father", "bride_mother",
  "bride_mother_deceased", "bride_photo_url", "bride_tribe", "bride_child_order",
  "bride_ig", "bride_fb", "bride_x", "bride_tiktok", "show_bride_socmed",
  "bride_photos",
  "groom_nickname", "groom_fullname", "groom_father", "groom_mother",
  "groom_mother_deceased", "groom_photo_url", "groom_tribe", "groom_child_order",
  "groom_ig", "groom_fb", "groom_x", "groom_tiktok", "show_groom_socmed",
  "groom_photos",
  "profile_bg_url",
  "wedding_day", "wedding_date", "wedding_date_iso",
  "akad_time", "akad_venue", "akad_address", "akad_maps_url", "akad_embed_url",
  "resepsi_time", "resepsi_venue", "resepsi_address", "resepsi_maps_url", "resepsi_embed_url",
  "same_venue",
  "love_story", "bank_accounts",
  "gift_recipient", "gift_address", "gift_show_bank", "gift_show_address", "gift_collapse",
  "appreciation_photo_url", "appreciation_message",
  "event_subtitle", "gift_subtitle",
  "font_family",
  "color_theme",
  "ornament_style",
  "petal_intensity",
  "section_ornament",
  "wedding_hashtag",
  "music_credit",
  "show_section_kisah", "show_section_galeri", "show_section_gift", "show_section_rsvp",
  "show_section_ayat", "show_section_map", "show_section_doa", "show_section_countdown", "show_section_adab",
  // visitor_count dikelola oleh /api/visitor — tidak boleh di-set via PUT /api/settings
]);

/** Max length per settings value */
const SETTINGS_VALUE_MAX: Record<string, number> = {
  bride_nickname: 80,    bride_fullname: 150,   bride_father: 100,  bride_mother: 100,
  bride_photo_url: 500,  bride_tribe: 80,       bride_child_order: 30,
  bride_ig: 100,         bride_fb: 200,         bride_x: 100,       bride_tiktok: 100,
  groom_nickname: 80,    groom_fullname: 150,   groom_father: 100,  groom_mother: 100,
  groom_photo_url: 500,  groom_tribe: 80,       groom_child_order: 30,
  groom_ig: 100,         groom_fb: 200,         groom_x: 100,       groom_tiktok: 100,
  profile_bg_url: 500,
  wedding_day: 30,       wedding_date: 50,      wedding_date_iso: 10,
  akad_time: 50,         akad_venue: 200,       akad_address: 300,  akad_maps_url: 500,
  akad_embed_url: 1000,
  resepsi_time: 50,      resepsi_venue: 200,    resepsi_address: 300, resepsi_maps_url: 500,
  resepsi_embed_url: 1000,
  love_story: 8000,      bank_accounts: 3000,
  bride_photos: 5000,    groom_photos: 5000,
  gift_recipient: 150,   gift_address: 300,
  appreciation_photo_url: 500, appreciation_message: 1000,
  event_subtitle: 400,   gift_subtitle: 400,
  font_family: 80,       color_theme: 20,       ornament_style: 20,
  petal_intensity: 20,   section_ornament: 20,  wedding_hashtag: 80,
  music_credit: 120,
};

const BOOLEAN_KEYS = new Set([
  "bride_mother_deceased", "groom_mother_deceased",
  "show_bride_socmed", "show_groom_socmed",
  "gift_show_bank", "gift_show_address", "gift_collapse",
  "show_section_kisah", "show_section_galeri", "show_section_gift", "show_section_rsvp",
  "show_section_ayat", "show_section_map", "show_section_doa", "show_section_countdown", "show_section_adab",
  "same_venue",
]);

const JSON_KEYS = new Set(["love_story", "bank_accounts", "bride_photos", "groom_photos"]);

/**
 * Validasi dan sanitasi seluruh settings payload dari PUT /api/settings.
 * Return error string jika gagal, atau sanitized Record<string,string> jika ok.
 */
export function sanitizeSettingsPayload(
  body: unknown
): { ok: true; entries: Record<string, string> } | { ok: false; error: string } {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Body harus berupa object key-value." };
  }

  const entries: Record<string, string> = {};

  for (const [key, val] of Object.entries(body as Record<string, unknown>)) {
    // Whitelist key
    if (!ALLOWED_SETTINGS_KEYS.has(key)) {
      return { ok: false, error: `Key "${key}" tidak diizinkan.` };
    }

    if (typeof val !== "string") {
      return { ok: false, error: `Value untuk "${key}" harus string.` };
    }

    // visitor_count: hanya angka non-negatif
    if (key === "visitor_count") {
      const n = parseInt(val, 10);
      if (isNaN(n) || n < 0) {
        return { ok: false, error: `Value untuk "visitor_count" harus angka non-negatif.` };
      }
      entries[key] = String(n);
      continue;
    }

    // Boolean keys: hanya "0" atau "1"
    if (BOOLEAN_KEYS.has(key)) {
      if (val !== "0" && val !== "1") {
        return { ok: false, error: `Value untuk "${key}" harus "0" atau "1".` };
      }
      entries[key] = val;
      continue;
    }

    // JSON keys: validasi parseable, lalu strip per field
    if (JSON_KEYS.has(key)) {
      try {
        JSON.parse(val); // hanya validasi struktur JSON, simpan as-is
      } catch {
        return { ok: false, error: `Value untuk "${key}" harus berupa JSON yang valid.` };
      }
      const maxLen = SETTINGS_VALUE_MAX[key] ?? 5000;
      if (val.length > maxLen) {
        return { ok: false, error: `Value untuk "${key}" terlalu panjang (maks ${maxLen} karakter).` };
      }
      entries[key] = val;
      continue;
    }

    // URL keys: validasi format URL
    if (key.endsWith("_url")) {
      if (val !== "" && !isValidUrl(val)) {
        return { ok: false, error: `Value untuk "${key}" harus berupa URL yang valid.` };
      }
      // Embed URL harus berasal dari domain Google Maps
      if ((key === "akad_embed_url" || key === "resepsi_embed_url") && val !== "") {
        if (!val.includes("google.com/maps")) {
          return { ok: false, error: `Value untuk "${key}" harus berupa URL embed Google Maps (google.com/maps).` };
        }
      }
      const maxLen = SETTINGS_VALUE_MAX[key] ?? 500;
      entries[key] = stripDangerousChars(val).substring(0, maxLen);
      continue;
    }

    // String biasa
    const maxLen = SETTINGS_VALUE_MAX[key] ?? 300;
    const cleaned = stripDangerousChars(val).trim();
    if (cleaned.length > maxLen) {
      return { ok: false, error: `Value untuk "${key}" terlalu panjang (maks ${maxLen} karakter).` };
    }
    entries[key] = cleaned;
  }

  return { ok: true, entries };
}

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

function isValidUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}
