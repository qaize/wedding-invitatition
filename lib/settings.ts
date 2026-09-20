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

export interface WeddingSettings {
  // Mempelai Wanita
  bride_nickname:        string;
  bride_fullname:        string;
  bride_father:          string;
  bride_mother:          string;
  bride_mother_deceased: boolean;
  bride_photo_url:       string;
  // Mempelai Pria
  groom_nickname:        string;
  groom_fullname:        string;
  groom_father:          string;
  groom_mother:          string;
  groom_mother_deceased: boolean;
  groom_photo_url:       string;
  // Acara
  wedding_day:           string;
  wedding_date:          string;
  wedding_date_iso:      string;
  akad_time:             string;
  resepsi_time:          string;
  akad_venue:            string;
  akad_address:          string;
  akad_maps_url:         string;
  resepsi_venue:         string;
  resepsi_address:       string;
  resepsi_maps_url:      string;
  // Kisah Cinta
  love_story:            LoveStoryItem[];
}

const DEFAULTS: Omit<WeddingSettings, "bride_mother_deceased" | "groom_mother_deceased" | "love_story"> & {
  bride_mother_deceased: string;
  groom_mother_deceased: string;
  love_story: string;
} = {
  bride_nickname:        "Mona",
  bride_fullname:        "Mona Fioni, S.T.",
  bride_father:          "Jhoni Gunawan",
  bride_mother:          "Fivi Sumanti",
  bride_mother_deceased: "0",
  bride_photo_url:       "",
  groom_nickname:        "Bana",
  groom_fullname:        "Ikhwani Syahbana, S.T.",
  groom_father:          "Suriansah Taufik",
  groom_mother:          "Nurkhasanah",
  groom_mother_deceased: "1",
  groom_photo_url:       "",
  wedding_day:           "Jum'at",
  wedding_date:          "11 Desember 2026",
  wedding_date_iso:      "2026-12-11",
  akad_time:             "08.00 – 10.00 WIB",
  resepsi_time:          "10.00 – 21.00 WIB",
  akad_venue:            "Masjid Raya Baiturrahmah",
  akad_address:          "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
  akad_maps_url:         "https://maps.google.com/?q=Masjid+Raya+Baiturrahmah+Padang",
  resepsi_venue:         "Gedung Serbaguna Minang Fantasi",
  resepsi_address:       "Jl. Prof. Dr. Hamka No. 5, Tabing, Koto Tangah, Kota Padang, Sumatera Barat 25172",
  resepsi_maps_url:      "https://maps.google.com/?q=Gedung+Minang+Fantasi+Padang",
  love_story: JSON.stringify([
    { year: "2019", title: "Awal Pertemuan",    icon: "🌱", text: "Kami pertama kali bertemu di sebuah acara kampus di Padang. Sebuah percakapan singkat yang ternyata menjadi awal dari segalanya." },
    { year: "2021", title: "Menjalin Hubungan", icon: "💙", text: "Setelah saling mengenal lebih dalam, kami memutuskan untuk melangkah bersama, saling menguatkan dalam suka dan duka." },
    { year: "2025", title: "Lamaran",           icon: "💍", text: "Dengan restu kedua keluarga, kami mengikat janji dalam prosesi lamaran yang penuh haru dan kebahagiaan." },
    { year: "2026", title: "Menuju Pelaminan",  icon: "👰", text: "Kini kami siap menyempurnakan separuh agama, memohon doa restu dari keluarga dan sahabat tercinta." },
  ]),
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

  return {
    bride_nickname:        get("bride_nickname"),
    bride_fullname:        get("bride_fullname"),
    bride_father:          get("bride_father"),
    bride_mother:          get("bride_mother"),
    bride_mother_deceased: get("bride_mother_deceased") === "1",
    bride_photo_url:       get("bride_photo_url"),
    groom_nickname:        get("groom_nickname"),
    groom_fullname:        get("groom_fullname"),
    groom_father:          get("groom_father"),
    groom_mother:          get("groom_mother"),
    groom_mother_deceased: get("groom_mother_deceased") === "1",
    groom_photo_url:       get("groom_photo_url"),
    wedding_day:           get("wedding_day"),
    wedding_date:          get("wedding_date"),
    wedding_date_iso:      get("wedding_date_iso"),
    akad_time:             get("akad_time"),
    resepsi_time:          get("resepsi_time"),
    akad_venue:            get("akad_venue"),
    akad_address:          get("akad_address"),
    akad_maps_url:         get("akad_maps_url"),
    resepsi_venue:         get("resepsi_venue"),
    resepsi_address:       get("resepsi_address"),
    resepsi_maps_url:      get("resepsi_maps_url"),
    love_story:            loveStory,
  };
}
