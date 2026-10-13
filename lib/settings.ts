// lib/settings.ts
// Helper untuk mengambil settings dari DB dengan fallback ke nilai default
// Digunakan di Server Components dan API routes

import { getAllSettings } from "@/lib/db";

export interface LoveStoryItem {
  year:  string;
  title: string;
  icon:  string;
  text:  string;
}

export interface BankAccount {
  id:        string;
  bank:      string;
  number:    string;
  holder:    string;
  /** Key logo bank dari /public/images/logo_{key}.png — opsional */
  logo_key?: string;
}

export interface WeddingSettings {
  // Mempelai Wanita
  bride_nickname:        string;
  bride_fullname:        string;
  bride_father:          string;
  bride_mother:          string;
  bride_mother_deceased: boolean;
  bride_photo_url:       string;
  bride_photos:          string[]; // array URL foto tambahan
  bride_tribe:           string;
  bride_child_order:     string;  // mis. "Pertama", "Kedua", "Ketiga", dll
  // Sosial media mempelai wanita
  bride_ig:              string;
  bride_fb:              string;
  bride_x:               string;
  bride_tiktok:          string;
  show_bride_socmed:     boolean; // tampilkan sosmed mempelai wanita
  // Mempelai Pria
  groom_nickname:        string;
  groom_fullname:        string;
  groom_father:          string;
  groom_mother:          string;
  groom_mother_deceased: boolean;
  groom_photo_url:       string;
  groom_photos:          string[]; // array URL foto tambahan
  groom_tribe:           string;
  groom_child_order:     string;  // mis. "Pertama", "Kedua", "Ketiga", dll
  // Sosial media mempelai pria
  groom_ig:              string;
  groom_fb:              string;
  groom_x:               string;
  groom_tiktok:          string;
  show_groom_socmed:     boolean; // tampilkan sosmed mempelai pria
  // Background section mempelai
  profile_bg_url:        string;
  // Acara
  wedding_day:           string;
  wedding_date:          string;
  wedding_date_iso:      string;
  akad_time:             string;
  resepsi_time:          string;
  akad_venue:            string;
  akad_address:          string;
  akad_maps_url:         string;
  akad_embed_url:        string;  // URL embed Google Maps untuk mini map akad
  resepsi_venue:         string;
  resepsi_address:       string;
  resepsi_maps_url:      string;
  resepsi_embed_url:     string;  // URL embed Google Maps untuk mini map resepsi
  /**
   * true  → akad & resepsi di venue yang sama → tampilkan 1 card gabungan (layout default)
   * false → venue berbeda → tampilkan 2 card berdampingan (layout horizontal)
   */
  same_venue:            boolean;
  // Kisah Cinta
  love_story:            LoveStoryItem[];
  // Wedding Gift
  bank_accounts:         BankAccount[];  // JSON array
  gift_recipient:        string;
  gift_address:          string;
  gift_show_bank:        boolean;        // tampilkan bagian rekening
  gift_show_address:     boolean;        // tampilkan bagian alamat
  gift_collapse:         boolean;        // true = pakai tombol buka, false = langsung tampil
  // Appreciation / Penutup
  appreciation_photo_url: string;       // foto di section penutup
  appreciation_message:   string;       // teks ucapan terima kasih
  // Subtitle section
  event_subtitle:         string;       // redaksi bawah judul Detail Acara
  gift_subtitle:          string;       // redaksi bawah judul Hadiah Pernikahan
  // Font & Tampilan
  font_family:           string;         // key font, mis. "dancing-script"
  color_theme:           string;         // key tema, mis. "blue" | "burgundy" | "maroon" | "black" | "grey"
  ornament_style:        string;         // "minimal" | "classic" | "blooming" | "petals"
  petal_intensity:       string;         // "none" | "light" | "medium" | "heavy"
  section_ornament:      string;         // "none" | "corner" | "full"
  // Hashtag pernikahan
  wedding_hashtag:       string;         // mis. "#BanaMona"
  // Credit musik latar
  music_credit:          string;         // mis. "♪ Speechless - Naomi Scott"
  // Visibilitas Section
  show_section_kisah:    boolean;
  show_section_galeri:   boolean;
  show_section_gift:     boolean;
  show_section_rsvp:     boolean;
  show_section_ayat:     boolean;
  show_section_map:      boolean;
  show_section_doa:      boolean;
  show_section_countdown: boolean;
  show_section_adab:     boolean;
}

// ──────────────────────────────────────────────
// Pilihan font undangan terbaik
// ──────────────────────────────────────────────
export { FONT_OPTIONS, type FontKey } from "./font-options";
export { THEME_OPTIONS, type ThemeKey, getThemeByKey } from "./theme-options";

const DEFAULTS: Omit<WeddingSettings,
  "bride_mother_deceased" | "groom_mother_deceased" | "love_story" |
  "bank_accounts" | "gift_show_bank" | "gift_show_address" | "gift_collapse" |
  "show_section_kisah" | "show_section_galeri" | "show_section_gift" | "show_section_rsvp" |
  "show_section_ayat" | "show_section_map" | "show_section_doa" | "show_section_countdown" | "show_section_adab" |
  "show_bride_socmed" | "show_groom_socmed" | "same_venue" |
  "bride_photos" | "groom_photos"
> & {
  bride_mother_deceased: string;
  groom_mother_deceased: string;
  love_story:            string;
  bank_accounts:         string;
  gift_show_bank:        string;
  gift_show_address:     string;
  gift_collapse:         string;
  show_section_kisah:    string;
  show_section_galeri:   string;
  show_section_gift:     string;
  show_section_rsvp:     string;
  show_section_ayat:     string;
  show_section_map:      string;
  show_section_doa:      string;
  show_section_countdown: string;
  show_section_adab:     string;
  show_bride_socmed:     string;
  same_venue:            string;
  show_groom_socmed:     string;
  bride_photos:          string;
  groom_photos:          string;
} = {
  bride_nickname:        "Mona",
  bride_fullname:        "Mona Fioni, S.T.",
  bride_father:          "Jhoni Gunawan",
  bride_mother:          "Fivi Sumanti",
  bride_mother_deceased: "0",
  bride_photo_url:       "",
  bride_photos:          JSON.stringify([]),
  bride_tribe:           "Minang",
  bride_child_order:     "Pertama",
  bride_ig:              "",
  bride_fb:              "",
  bride_x:               "",
  bride_tiktok:          "",
  show_bride_socmed:     "1",
  groom_nickname:        "Bana",
  groom_fullname:        "Ikhwani Syahbana, S.T.",
  groom_father:          "Suriansah Taufik",
  groom_mother:          "Nurkhasanah",
  groom_mother_deceased: "1",
  groom_photo_url:       "",
  groom_photos:          JSON.stringify([]),
  groom_tribe:           "Sasak",
  groom_child_order:     "Pertama",
  groom_ig:              "",
  groom_fb:              "",
  groom_x:               "",
  groom_tiktok:          "",
  show_groom_socmed:     "1",
  profile_bg_url:        "",
  wedding_day:           "Jum'at",
  wedding_date:          "11 Desember 2026",
  wedding_date_iso:      "2026-12-11",
  akad_time:             "08.00 – 10.00 WIB",
  resepsi_time:          "10.00 – 21.00 WIB",
  akad_venue:            "Masjid Raya Baiturrahmah",
  akad_address:          "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
  akad_maps_url:         "https://maps.google.com/?q=Masjid+Raya+Baiturrahmah+Padang",
  akad_embed_url:        "",
  resepsi_venue:         "Gedung Serbaguna Minang Fantasi",
  resepsi_address:       "Jl. Prof. Dr. Hamka No. 5, Tabing, Koto Tangah, Kota Padang, Sumatera Barat 25172",
  resepsi_maps_url:      "https://maps.google.com/?q=Gedung+Minang+Fantasi+Padang",
  resepsi_embed_url:     "",
  // "1" = venue sama → 1 card gabungan; "0" = venue berbeda → 2 card berdampingan
  same_venue:            "0",
  love_story: JSON.stringify([
    { year: "2019", title: "Awal Pertemuan",    icon: "🌱", text: "Kami pertama kali bertemu di sebuah acara kampus di Padang. Sebuah percakapan singkat yang ternyata menjadi awal dari segalanya." },
    { year: "2021", title: "Menjalin Hubungan", icon: "💙", text: "Setelah saling mengenal lebih dalam, kami memutuskan untuk melangkah bersama, saling menguatkan dalam suka dan duka." },
    { year: "2025", title: "Lamaran",           icon: "💍", text: "Dengan restu kedua keluarga, kami mengikat janji dalam prosesi lamaran yang penuh haru dan kebahagiaan." },
    { year: "2026", title: "Menuju Pelaminan",  icon: "👰", text: "Kini kami siap menyempurnakan separuh agama, memohon doa restu dari keluarga dan sahabat tercinta." },
  ]),
  // Gift defaults
  bank_accounts: JSON.stringify([
    { id: "bca",     bank: "Bank BCA",     number: "1234567890", holder: "Bana Pratama" },
    { id: "mandiri", bank: "Bank Mandiri", number: "0987654321", holder: "Mona Sari"    },
  ]),
  gift_recipient:    "Bana & Mona",
  gift_address:      "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
  gift_show_bank:    "1",
  gift_show_address: "1",
  gift_collapse:     "1",  // "1" = pakai tombol buka, "0" = langsung tampil
  // Appreciation
  appreciation_photo_url: "",
  appreciation_message:   "Atas kehadiran dan doa restu yang Bapak/Ibu/Saudara/i berikan, kami mengucapkan terima kasih. Semoga Allah SWT senantiasa melimpahkan rahmat dan berkah-Nya kepada kita semua.",
  // Subtitle section
  event_subtitle: "Assalamu'alaikum warahmatullahi wabarakatuh. Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta'ala, kami mengundang Bapak/Ibu/Saudara/i, untuk menghadiri acara pernikahan kami pada:",
  gift_subtitle:  "Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih untuk kami, dapat melalui:",
  // Font default
  font_family:       "dancing-script",
  // Tema warna default
  color_theme:       "blue",
  // Ornamen & animasi default
  ornament_style:    "classic",
  petal_intensity:   "medium",
  section_ornament:  "corner",
  // Hashtag pernikahan
  wedding_hashtag:   "#BanaMona",
  // Credit musik latar
  music_credit:      "",
  // Visibilitas section — semua tampil by default
  show_section_kisah:     "1",
  show_section_galeri:    "1",
  show_section_gift:      "1",
  show_section_rsvp:      "1",
  show_section_ayat:      "1",
  show_section_map:       "1",
  show_section_doa:       "1",
  show_section_countdown: "1",
  show_section_adab:      "1",
};

export async function getWeddingSettings(): Promise<WeddingSettings> {
  const raw = await getAllSettings();
  const get  = (key: string) => raw[key] ?? (DEFAULTS as Record<string, string>)[key] ?? "";

  let loveStory: LoveStoryItem[] = [];
  try {
    loveStory = JSON.parse(get("love_story"));
  } catch {
    loveStory = JSON.parse(DEFAULTS.love_story);
  }

  let bankAccounts: BankAccount[] = [];
  try {
    bankAccounts = JSON.parse(get("bank_accounts"));
  } catch {
    bankAccounts = JSON.parse(DEFAULTS.bank_accounts);
  }

  let bridePhotos: string[] = [];
  try {
    const parsed = JSON.parse(get("bride_photos"));
    bridePhotos = Array.isArray(parsed) ? parsed : [];
  } catch {
    bridePhotos = [];
  }

  let groomPhotos: string[] = [];
  try {
    const parsed = JSON.parse(get("groom_photos"));
    groomPhotos = Array.isArray(parsed) ? parsed : [];
  } catch {
    groomPhotos = [];
  }

  return {
    bride_nickname:        get("bride_nickname"),
    bride_fullname:        get("bride_fullname"),
    bride_father:          get("bride_father"),
    bride_mother:          get("bride_mother"),
    bride_mother_deceased: get("bride_mother_deceased") === "1",
    bride_photo_url:       get("bride_photo_url"),
    bride_photos:          bridePhotos,
    bride_tribe:           get("bride_tribe"),
    bride_child_order:     get("bride_child_order"),
    bride_ig:              get("bride_ig"),
    bride_fb:              get("bride_fb"),
    bride_x:               get("bride_x"),
    bride_tiktok:          get("bride_tiktok"),
    show_bride_socmed:     get("show_bride_socmed") !== "0",
    groom_nickname:        get("groom_nickname"),
    groom_fullname:        get("groom_fullname"),
    groom_father:          get("groom_father"),
    groom_mother:          get("groom_mother"),
    groom_mother_deceased: get("groom_mother_deceased") === "1",
    groom_photo_url:       get("groom_photo_url"),
    groom_photos:          groomPhotos,
    groom_tribe:           get("groom_tribe"),
    groom_child_order:     get("groom_child_order"),
    groom_ig:              get("groom_ig"),
    groom_fb:              get("groom_fb"),
    groom_x:               get("groom_x"),
    groom_tiktok:          get("groom_tiktok"),
    show_groom_socmed:     get("show_groom_socmed") !== "0",
    profile_bg_url:        get("profile_bg_url"),
    wedding_day:           get("wedding_day"),
    wedding_date:          get("wedding_date"),
    wedding_date_iso:      get("wedding_date_iso"),
    akad_time:             get("akad_time"),
    resepsi_time:          get("resepsi_time"),
    akad_venue:            get("akad_venue"),
    akad_address:          get("akad_address"),
    akad_maps_url:         get("akad_maps_url"),
    akad_embed_url:        get("akad_embed_url"),
    resepsi_venue:         get("resepsi_venue"),
    resepsi_address:       get("resepsi_address"),
    resepsi_maps_url:      get("resepsi_maps_url"),
    resepsi_embed_url:     get("resepsi_embed_url"),
    love_story:            loveStory,
    bank_accounts:         bankAccounts,
    gift_recipient:        get("gift_recipient"),
    gift_address:          get("gift_address"),
    gift_show_bank:        get("gift_show_bank") !== "0",
    gift_show_address:     get("gift_show_address") !== "0",
    gift_collapse:         get("gift_collapse") !== "0",
    appreciation_photo_url: get("appreciation_photo_url"),
    appreciation_message:   get("appreciation_message") || "Atas kehadiran dan doa restu yang Bapak/Ibu/Saudara/i berikan, kami mengucapkan terima kasih. Semoga Allah SWT senantiasa melimpahkan rahmat dan berkah-Nya kepada kita semua.",
    event_subtitle: get("event_subtitle") || "Assalamu'alaikum warahmatullahi wabarakatuh. Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta'ala, kami mengundang Bapak/Ibu/Saudara/i, untuk menghadiri acara pernikahan kami pada:",
    gift_subtitle:  get("gift_subtitle")  || "Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih untuk kami, dapat melalui:",
    font_family:           get("font_family") || "dancing-script",
    color_theme:           get("color_theme") || "blue",
    ornament_style:        get("ornament_style") || "classic",
    petal_intensity:       get("petal_intensity") || "medium",
    section_ornament:      get("section_ornament") || "corner",
    wedding_hashtag:       get("wedding_hashtag") || "#BanaMona",
    music_credit:          get("music_credit") || "",
    show_section_kisah:     get("show_section_kisah")     !== "0",
    show_section_galeri:    get("show_section_galeri")    !== "0",
    show_section_gift:      get("show_section_gift")      !== "0",
    show_section_rsvp:      get("show_section_rsvp")      !== "0",
    show_section_ayat:      get("show_section_ayat")      !== "0",
    show_section_map:       get("show_section_map")       !== "0",
    show_section_doa:       get("show_section_doa")       !== "0",
    show_section_countdown: get("show_section_countdown") !== "0",
    show_section_adab:      get("show_section_adab")      !== "0",
    same_venue:            get("same_venue") === "1",
  };
}
