"use client";

// app/admin/page.tsx
// Dashboard admin — Galeri, RSVP, Settings — Soft Blue Elegance

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// ──────────────────────────────────────────────
// Animation variants
// ──────────────────────────────────────────────
const tabVariants = {
  initial: { opacity: 0, y: 16, filter: "blur(4px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(3px)",
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

const containerVariants = {
  animate: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};
import {
  FaImages, FaUpload, FaTrash, FaSignOutAlt, FaSpinner,
  FaCheckCircle, FaTimesCircle, FaQuestionCircle, FaUsers,
  FaEdit, FaSave, FaTimes, FaCamera, FaCog, FaPlus,
  FaGift, FaUniversity, FaMapMarkerAlt, FaFont, FaEye, FaEyeSlash,
  FaInstagram, FaFacebook, FaTiktok, FaPalette, FaMagic,
  FaArrowLeft, FaArrowRight,
  FaChartBar, FaBars, FaHeart, FaEnvelope, FaPercentage, FaExternalLinkAlt,
  FaWhatsapp, FaFileExcel, FaDownload, FaTable, FaMobileAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FONT_OPTIONS } from "@/lib/font-options";
import { THEME_OPTIONS, getThemeByKey, buildThemeCSSVars } from "@/lib/theme-options";
import {
  ORNAMENT_STYLE_OPTIONS,
  PETAL_INTENSITY_OPTIONS,
  SECTION_ORNAMENT_OPTIONS,
} from "@/lib/template-options";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────
interface Photo {
  id: number;
  cloudinary_id: string;
  url: string;
  caption: string;
  sort_order: number;
  created_at: string;
}

interface Wish {
  id: number;
  name: string;
  attendance: "hadir" | "tidak_hadir" | "masih_ragu";
  guest_count: number;
  message: string;
  created_at: string;
  deleted_at: string | null;
}

type Tab = "dashboard" | "galeri" | "rsvp" | "settings" | "tema" | "blast";

// ──────────────────────────────────────────────
// Settings types
// ──────────────────────────────────────────────
interface LoveStoryItem { year: string; title: string; icon: string; text: string; }
interface BankAccount   { id: string; bank: string; number: string; holder: string; logo_key?: string; }

// Logo bank tersedia di /public/images/logo_{key}.png
const BANK_LOGO_OPTIONS: { key: string; label: string }[] = [
  { key: "",             label: "— Tanpa Logo —" },
  { key: "bca",          label: "BCA" },
  { key: "mandiri",      label: "Mandiri" },
  { key: "cimb_syariah", label: "CIMB Niaga Syariah" },
];
interface SettingsForm {
  bride_nickname: string; bride_fullname: string;
  bride_father: string;   bride_mother: string;
  bride_mother_deceased: string; bride_photo_url: string;
  bride_tribe: string;
  bride_child_order: string;
  // Sosmed mempelai wanita
  bride_ig: string; bride_fb: string; bride_x: string; bride_tiktok: string;
  show_bride_socmed: string;  // "1" | "0"
  groom_nickname: string; groom_fullname: string;
  groom_father: string;   groom_mother: string;
  groom_mother_deceased: string; groom_photo_url: string;
  groom_tribe: string;
  groom_child_order: string;
  // Sosmed mempelai pria
  groom_ig: string; groom_fb: string; groom_x: string; groom_tiktok: string;
  show_groom_socmed: string;  // "1" | "0"
  // Background section mempelai
  profile_bg_url: string;
  wedding_day: string;    wedding_date: string; wedding_date_iso: string;
  akad_time: string;      resepsi_time: string;
  akad_venue: string;     akad_address: string;  akad_maps_url: string;  akad_embed_url: string;
  resepsi_venue: string;  resepsi_address: string; resepsi_maps_url: string; resepsi_embed_url: string;
  /**
   * "1" = venue akad & resepsi sama → tampil 1 card gabungan
   * "0" = venue berbeda → tampil 2 card berdampingan horizontal
   */
  same_venue: string;
  love_story: string;   // JSON string
  // Gift
  bank_accounts:     string;  // JSON string
  bride_photos:      string;  // JSON string
  groom_photos:      string;  // JSON string
  gift_recipient:    string;
  gift_address:      string;
  gift_show_bank:    string;  // "1" | "0"
  gift_show_address: string;  // "1" | "0"
  gift_collapse:     string;  // "1" = pakai tombol buka (default), "0" = langsung tampil
  // Appreciation / Penutup
  appreciation_photo_url: string;
  appreciation_message:   string;
  // Subtitle section
  event_subtitle: string;
  gift_subtitle:  string;
  // Font
  font_family: string;
  // Tema Warna
  color_theme: string;
  // Ornamen & Animasi
  ornament_style:   string;  // "minimal" | "classic" | "blooming" | "grand"
  petal_intensity:  string;  // "none" | "light" | "medium" | "heavy"
  section_ornament: string;  // "none" | "corner" | "full"
  // Hashtag pernikahan
  wedding_hashtag: string;
  // Credit musik latar
  music_credit: string;
  // Visibilitas Section
  show_section_kisah:     string;  // "1" | "0"
  show_section_galeri:    string;  // "1" | "0"
  show_section_gift:      string;  // "1" | "0"
  show_section_rsvp:      string;  // "1" | "0"
  show_section_ayat:      string;  // "1" | "0"
  show_section_map:       string;  // "1" | "0"
  show_section_doa:       string;  // "1" | "0"
  show_section_countdown: string;  // "1" | "0"
  show_section_adab:      string;  // "1" | "0"
  // Tracker
  visitor_count: string;
}

// ──────────────────────────────────────────────
// Whitelist key settings yang boleh dikirim ke DB.
// Dideklarasikan di module scope agar bisa dipakai
// di fetchSettings (saat init) dan handleSaveSettings
// tanpa risiko temporal dead zone.
// ──────────────────────────────────────────────
const BLAST_PAGE_SIZE = 30; // baris per halaman di tabel tamu blast WA
const RSVP_PAGE_SIZE  = 10; // baris per halaman di tabel RSVP admin

const SETTINGS_WHITELIST = new Set([
  "bride_nickname","bride_fullname","bride_father","bride_mother",
  "bride_mother_deceased","bride_photo_url","bride_tribe","bride_child_order",
  "bride_ig","bride_fb","bride_x","bride_tiktok","show_bride_socmed",
  "groom_nickname","groom_fullname","groom_father","groom_mother",
  "groom_mother_deceased","groom_photo_url","groom_tribe","groom_child_order",
  "groom_ig","groom_fb","groom_x","groom_tiktok","show_groom_socmed",
  "profile_bg_url",
  "wedding_day","wedding_date","wedding_date_iso",
  "akad_time","akad_venue","akad_address","akad_maps_url","akad_embed_url",
  "resepsi_time","resepsi_venue","resepsi_address","resepsi_maps_url","resepsi_embed_url",
  "same_venue",
  "love_story","bank_accounts","bride_photos","groom_photos",
  "gift_recipient","gift_address","gift_show_bank","gift_show_address","gift_collapse",
  "appreciation_photo_url","appreciation_message",
  "event_subtitle","gift_subtitle",
  "font_family","color_theme",
  "ornament_style","petal_intensity","section_ornament",
  "wedding_hashtag",
  "music_credit",
  "show_section_kisah","show_section_galeri","show_section_gift","show_section_rsvp",
  "show_section_ayat","show_section_map","show_section_doa","show_section_countdown","show_section_adab",
  // visitor_count sengaja tidak dimasukkan — nilainya dikelola oleh
  // /api/visitor (read-only tracker), bukan di-set via settings PUT.
]);

// ──────────────────────────────────────────────
// Badge kehadiran
// ──────────────────────────────────────────────
function AttendanceBadge({ attendance }: { attendance: Wish["attendance"] }) {
  const config = {
    hadir:        { icon: <FaCheckCircle />,   label: "Hadir",       cls: "bg-green-100 text-green-700 border-green-200" },
    tidak_hadir:  { icon: <FaTimesCircle />,   label: "Tidak Hadir", cls: "bg-red-100 text-red-600 border-red-200" },
    masih_ragu:   { icon: <FaQuestionCircle />, label: "Masih Ragu", cls: "bg-amber-100 text-amber-700 border-amber-200" },
  };
  const { icon, label, cls } = config[attendance] ?? config.masih_ragu;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-sans border rounded-sm ${cls}`}>
      {icon} {label}
    </span>
  );
}

// ──────────────────────────────────────────────
// Default settings — nilai awal form sebelum
// data dari DB dimuat. Dideklarasikan di module
// scope agar tidak dibuat ulang setiap render.
// ──────────────────────────────────────────────
const EMPTY_SETTINGS: SettingsForm = {
  bride_nickname: "Mona",    bride_fullname: "Mona Fioni, S.T.",
  bride_father: "Jhoni Gunawan", bride_mother: "Fivi Sumanti",
  bride_mother_deceased: "0", bride_photo_url: "",
  bride_tribe: "Minang",
  bride_child_order: "Pertama",
  bride_ig: "", bride_fb: "", bride_x: "", bride_tiktok: "",
  show_bride_socmed: "1",
  groom_nickname: "Bana",    groom_fullname: "Ikhwani Syahbana, S.T.",
  groom_father: "Suriansah Taufik", groom_mother: "Nurkhasanah",
  groom_mother_deceased: "1", groom_photo_url: "",
  groom_tribe: "Sasak",
  groom_child_order: "Pertama",
  groom_ig: "", groom_fb: "", groom_x: "", groom_tiktok: "",
  show_groom_socmed: "1",
  profile_bg_url: "",
  wedding_day: "Jum'at",     wedding_date: "11 Desember 2026",
  wedding_date_iso: "2026-12-11",
  akad_time: "08.00 – 10.00 WIB",    resepsi_time: "10.00 – 21.00 WIB",
  akad_venue: "Masjid Raya Baiturrahmah", akad_address: "", akad_maps_url: "", akad_embed_url: "",
  resepsi_venue: "Gedung Serbaguna Minang Fantasi", resepsi_address: "", resepsi_maps_url: "", resepsi_embed_url: "",
  same_venue: "0",  // default: venue berbeda → 2 card
  love_story: "[]",
  // Gift
  bank_accounts:     JSON.stringify([
    { id: "bca",     bank: "Bank BCA",     number: "1234567890", holder: "Bana Pratama" },
    { id: "mandiri", bank: "Bank Mandiri", number: "0987654321", holder: "Mona Sari"    },
  ]),
  bride_photos: "[]",
  groom_photos: "[]",
  gift_recipient:    "Bana & Mona",
  gift_address:      "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
  gift_show_bank:    "1",
  gift_show_address: "1",
  gift_collapse:     "1",  // default: pakai tombol buka
  // Appreciation
  appreciation_photo_url: "",
  appreciation_message:   "Atas kehadiran dan doa restu yang Bapak/Ibu/Saudara/i berikan, kami mengucapkan terima kasih. Semoga Allah SWT senantiasa melimpahkan rahmat dan berkah-Nya kepada kita semua.",
  // Subtitle section
  event_subtitle: "Assalamu'alaikum warahmatullahi wabarakatuh. Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta'ala, kami mengundang Bapak/Ibu/Saudara/i, untuk menghadiri acara pernikahan kami pada:",
  gift_subtitle:  "Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih untuk kami, dapat melalui:",
  // Font
  font_family: "dancing-script",
  // Tema Warna
  color_theme: "blue",
  // Ornamen & Animasi
  ornament_style:   "classic",
  petal_intensity:  "medium",
  section_ornament: "corner",
  // Hashtag
  wedding_hashtag: "#BanaMona",
  // Credit musik latar
  music_credit: "",
  // Visibilitas Section
  show_section_kisah:     "1",
  show_section_galeri:    "1",
  show_section_gift:      "1",
  show_section_rsvp:      "1",
  show_section_ayat:      "1",
  show_section_map:       "1",
  show_section_doa:       "1",
  show_section_countdown: "1",
  show_section_adab:      "1",
  // Tracker — read-only, tidak disimpan via settings PUT
  visitor_count: "0",
};

// ──────────────────────────────────────────────
// Main Dashboard
// ──────────────────────────────────────────────
export default function AdminDashboard() {
  const router  = useRouter();
  const [tab, setTab] = useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Galeri state ──
  const [photos, setPhotos]         = useState<Photo[]>([]);
  const [photosLoading, setPhotosLoading] = useState(true);
  const [uploading, setUploading]   = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [editingCaption, setEditingCaption] = useState<number | null>(null);
  const [captionValue, setCaptionValue]     = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // ── RSVP state ──
  const [wishes, setWishes]               = useState<Wish[]>([]);
  const [wishesLoading, setWishesLoading] = useState(true);
  const [deletingWishId, setDeletingWishId] = useState<number | null>(null);
  const [restoringWishId, setRestoringWishId] = useState<number | null>(null);
  const [showHiddenWishes, setShowHiddenWishes] = useState(false);
  const [rsvpPage, setRsvpPage]           = useState(1);
  const [rsvpTotal, setRsvpTotal]         = useState(0);
  const [rsvpTotalPages, setRsvpTotalPages] = useState(1);
  const [rsvpStats, setRsvpStats]         = useState({ hadir: 0, tidak_hadir: 0, masih_ragu: 0, total_tamu: 0, total_hidden: 0 });

  // ── Settings state ──
  // EMPTY_SETTINGS didefinisikan di module scope (atas file).
  const [settingsForm, setSettingsForm]   = useState<SettingsForm>(EMPTY_SETTINGS);
  const [settingsLoading, setSettingsLoading] = useState(true);
  const [settingsSaving,  setSettingsSaving]  = useState(false);
  const [settingsMsg, setSettingsMsg]         = useState<{ type: "ok"|"err"; text: string } | null>(null);
  const [loveStory, setLoveStory]             = useState<LoveStoryItem[]>([]);
  const [bankAccounts, setBankAccounts]       = useState<BankAccount[]>([
    { id: "bca",     bank: "Bank BCA",     number: "1234567890", holder: "Bana Pratama", logo_key: "bca"     },
    { id: "mandiri", bank: "Bank Mandiri", number: "0987654321", holder: "Mona Sari",    logo_key: "mandiri" },
  ]);
  const bridePhotoRef = useRef<HTMLInputElement>(null);
  const groomPhotoRef = useRef<HTMLInputElement>(null);
  const bgPhotoRef    = useRef<HTMLInputElement>(null);
  const appreciationPhotoRef = useRef<HTMLInputElement>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState<"bride"|"groom"|null>(null);
  const [uploadingBg,    setUploadingBg]    = useState(false);
  // Foto slideshow multi-upload
  const [bridePhotos, setBridePhotos] = useState<string[]>([]);
  const [groomPhotos, setGroomPhotos] = useState<string[]>([]);
  const [uploadingPhotos, setUploadingPhotos] = useState<"bride"|"groom"|null>(null);

  // ── Blast WA state ──
  // GuestEntry dideklarasikan di luar hook agar TypeScript bisa mengenal tipenya
  const [guestList, setGuestList]         = useState<{no:number;nama:string;nomor:string;status:"pending"|"sent"|"error"}[]>([]);
  const [blastTemplate, setBlastTemplate] = useState(
    "Assalamu'alaikum, {nama}.\n\nKami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami.\n\nSilakan buka undangan Anda di:\n{url}\n\nAtas kehadiran Anda, kami ucapkan terima kasih 🙏"
  );
  const [blastUrl, setBlastUrl]           = useState("");
  const [blastSending, setBlastSending]   = useState(false);
  const [blastProgress, setBlastProgress] = useState(0);
  const [blastDelay, setBlastDelay]       = useState(3);
  const [blastMsg, setBlastMsg]           = useState<{type:"ok"|"err"; text:string}|null>(null);
  const blastFileRef = useRef<HTMLInputElement>(null);
  const [blastPage, setBlastPage] = useState(1);
  const [blastLinksModal, setBlastLinksModal] = useState(false);

  // ─────────────────────────────────────────
  // Fetch data
  // ─────────────────────────────────────────
  const fetchPhotos = useCallback(async () => {
    setPhotosLoading(true);
    try {
      const r = await fetch("/api/photos");
      const d = await r.json();
      setPhotos(d.photos ?? []);
    } finally {
      setPhotosLoading(false);
    }
  }, []);

  const fetchWishes = useCallback(async (page = 1, showHidden = false) => {
    setWishesLoading(true);
    try {
      const params = new URLSearchParams({
        page:        String(page),
        limit:       String(RSVP_PAGE_SIZE),
        show_hidden: showHidden ? "1" : "0",
      });
      const r = await fetch(`/api/wishes/all?${params}`);
      const d = await r.json();
      setWishes(d.wishes ?? []);
      setRsvpTotal(d.total ?? 0);
      setRsvpTotalPages(d.totalPages ?? 1);
      if (d.stats) setRsvpStats(d.stats);
    } finally {
      setWishesLoading(false);
    }
  }, []);

  const fetchSettings = useCallback(async () => {
    setSettingsLoading(true);
    try {
      const r = await fetch("/api/settings");
      const d = await r.json();
      if (d.settings) {
        const s = d.settings as Record<string, string>;
        // Filter hanya key yang dikenal di SettingsForm — hindari key asing dari DB
        // masuk ke state dan berpotensi lolos ke payload save
        const safeEntries = Object.fromEntries(
          Object.entries(s).filter(([k]) => SETTINGS_WHITELIST.has(k))
        );
        setSettingsForm((prev) => ({ ...prev, ...safeEntries }));
        try { setLoveStory(JSON.parse(s.love_story ?? "[]")); } catch { setLoveStory([]); }
        try { setBankAccounts(JSON.parse(s.bank_accounts ?? "[]")); } catch { /* pakai default */ }
        try { setBridePhotos(JSON.parse(s.bride_photos ?? "[]")); } catch { setBridePhotos([]); }
        try { setGroomPhotos(JSON.parse(s.groom_photos ?? "[]")); } catch { setGroomPhotos([]); }
      }
    } finally {
      setSettingsLoading(false);
    }
  }, []);

  useEffect(() => { fetchPhotos(); }, [fetchPhotos]);
  // Fetch saat mount, ganti halaman, atau toggle showHidden
  useEffect(() => { fetchWishes(rsvpPage, showHiddenWishes); }, [fetchWishes, rsvpPage, showHiddenWishes]);
  useEffect(() => { fetchSettings(); }, [fetchSettings]);

  // Live-apply tema warna ke CSS vars saat user pilih tema di admin
  // — tidak perlu save dulu, langsung preview di halaman admin
  useEffect(() => {
    const theme = getThemeByKey(settingsForm.color_theme);
    const cssVars = buildThemeCSSVars(theme.colors);
    cssVars.split(";").map(s => s.trim()).filter(Boolean).forEach(decl => {
      const idx = decl.indexOf(":");
      if (idx === -1) return;
      document.documentElement.style.setProperty(decl.slice(0, idx).trim(), decl.slice(idx + 1).trim());
    });
  }, [settingsForm.color_theme]);

  // ─────────────────────────────────────────
  // Blast WA — parse Excel & kirim undangan
  // ─────────────────────────────────────────

  // Normalisasi nomor WA ke format internasional tanpa "+" (mis. 6281289629574)
  // Menangani: +62…, 62…, 0…, serta kasus 620… (strip 0 ekstra setelah kode negara)
  const normalizePhone = (raw: string) => {
    // Strip semua karakter non-digit (strip +, -, spasi, kurung, dsb.)
    let n = raw.replace(/\D/g, "");
    if (!n) return "";
    // 620xxx → 62xxx (ada 0 ekstra setelah kode negara)
    if (n.startsWith("620")) n = "62" + n.slice(3);
    // 0xxx → 62xxx
    else if (n.startsWith("0")) n = "62" + n.slice(1);
    // sudah diawali 62 → biarkan
    // selain itu → tambah 62 di depan
    else if (!n.startsWith("62")) n = "62" + n;
    return n;
  };

  const handleBlastExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const XLSX = await import("xlsx");
      const buf  = await file.arrayBuffer();
      const wb   = XLSX.read(buf, { type: "array" });
      const ws   = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: "" });
      if (rows.length === 0) {
        setBlastMsg({ type: "err", text: "File Excel kosong atau tidak memiliki data." });
        return;
      }
      const headerKeys = Object.keys(rows[0]);
      const namaKey  = headerKeys.find(k => /nama/i.test(k)) ?? headerKeys[0];
      const nomorKey = headerKeys.find(k => /nomor|no\.?\s*wa|whatsapp|hp|telepon|phone/i.test(k)) ?? headerKeys[1];
      const parsed = rows
        .map((row, i) => ({
          no: i + 1,
          nama:  String(row[namaKey]  ?? "").trim(),
          nomor: normalizePhone(String(row[nomorKey] ?? "").trim()),
          status: "pending" as const,
        }))
        .filter(g => g.nama && g.nomor);
      if (parsed.length === 0) {
        setBlastMsg({ type: "err", text: `Kolom terdeteksi: "${namaKey}" dan "${nomorKey}". Pastikan header kolom ada "Nama" dan "Nomor WA".` });
        return;
      }
      setGuestList(parsed);
      setBlastPage(1);
      setBlastMsg({ type: "ok", text: `Berhasil memuat ${parsed.length} tamu dari "${file.name}".` });
    } catch (err) {
      setBlastMsg({ type: "err", text: "Gagal membaca file Excel. Pastikan format .xlsx / .xls." });
      console.error(err);
    }
  };

  const handleBlastSend = async () => {
    const pending = guestList.filter(g => g.status !== "sent");
    if (pending.length === 0) {
      setBlastMsg({ type: "err", text: "Semua tamu sudah terkirim." });
      return;
    }
    const invitationUrl = blastUrl.trim();
    if (!invitationUrl) {
      setBlastMsg({ type: "err", text: "Isi Base URL Undangan terlebih dahulu." });
      return;
    }
    setBlastSending(true);
    setBlastProgress(0);
    setBlastMsg(null);
    for (let i = 0; i < pending.length; i++) {
      const guest = pending[i];
      const guestUrl = `${invitationUrl}?to=${encodeURIComponent(guest.nama)}`;
      const msg = blastTemplate
        .replace(/\{nama\}/gi, guest.nama)
        .replace(/\{url\}/gi, guestUrl);
      const raw = guest.nomor;
      const nomor = normalizePhone(raw);
      window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(msg)}`, "_blank");
      setGuestList(prev => prev.map(g => g.no === guest.no ? { ...g, status: "sent" as const } : g));
      setBlastProgress(Math.round(((i + 1) / pending.length) * 100));
      if (i < pending.length - 1) {
        await new Promise(res => setTimeout(res, blastDelay * 1000));
      }
    }
    setBlastSending(false);
    setBlastMsg({ type: "ok", text: `Selesai! ${pending.length} undangan telah dibuka di WhatsApp.` });
  };

  const handleExportExcel = async () => {
    if (guestList.length === 0) {
      setBlastMsg({ type: "err", text: "Tidak ada data tamu untuk di-export." });
      return;
    }
    try {
      const XLSX = await import("xlsx");
      const data = guestList.map(g => ({
        "No":       g.no,
        "Nama":     g.nama,
        "Nomor WA": g.nomor,
        "Status":   g.status === "sent" ? "Terkirim" : g.status === "error" ? "Error" : "Pending",
      }));
      const ws = XLSX.utils.json_to_sheet(data);
      ws["!cols"] = [{ wch: 5 }, { wch: 30 }, { wch: 18 }, { wch: 12 }];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Tamu Undangan");
      XLSX.writeFile(wb, "daftar-tamu-undangan.xlsx");
      setBlastMsg({ type: "ok", text: "File Excel berhasil di-download." });
    } catch (err) {
      setBlastMsg({ type: "err", text: "Gagal export Excel." });
      console.error(err);
    }
  };

  const handleDownloadTemplate = async () => {
    const XLSX = await import("xlsx");
    const data = [
      { "No": 1, "Nama": "Budi Santoso",  "Nomor WA": "08123456789" },
      { "No": 2, "Nama": "Siti Rahayu",   "Nomor WA": "08987654321" },
      { "No": 3, "Nama": "Ahmad Fauzi",   "Nomor WA": "08567891234" },
    ];
    const ws = XLSX.utils.json_to_sheet(data);
    ws["!cols"] = [{ wch: 5 }, { wch: 30 }, { wch: 18 }];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Tamu Undangan");
    XLSX.writeFile(wb, "template-tamu-undangan.xlsx");
  };

  // ─────────────────────────────────────────
  // Generate blast links (export ke teks wa.me)
  // ─────────────────────────────────────────
  const buildBlastLinks = () => {
    const invitationUrl = blastUrl.trim();
    return guestList.map((g) => {
      const guestUrl = invitationUrl
        ? `${invitationUrl}?to=${encodeURIComponent(g.nama)}`
        : "";
      const msg = blastTemplate
        .replace(/\{nama\}/gi, g.nama)
        .replace(/\{url\}/gi, guestUrl);
      const raw   = g.nomor;
      const nomor = normalizePhone(raw);
      return {
        nama:   g.nama,
        nomor,
        status: g.status,
        link:   `https://wa.me/${nomor}?text=${encodeURIComponent(msg)}`,
      };
    });
  };

  // ─────────────────────────────────────────
  // Upload foto
  // ─────────────────────────────────────────
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploadError(null);
    setUploading(true);

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("caption", "");

        const res = await fetch("/api/photos", { method: "POST", body: formData });
        if (!res.ok) {
          const d = await res.json();
          setUploadError(d.error ?? "Upload gagal.");
          break;
        }
      }
      await fetchPhotos();
    } finally {
      setUploading(false);
      // Reset input agar bisa upload file yang sama lagi
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // ─────────────────────────────────────────
  // Hapus foto
  // ─────────────────────────────────────────
  const handleDelete = async (id: number) => {
    if (!confirm("Yakin hapus foto ini? Tindakan tidak bisa dibatalkan.")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/photos/${id}`, { method: "DELETE" });
      if (!res.ok) {
        // API gagal — jangan hapus dari UI agar data tidak inconsistent
        const d = await res.json().catch(() => ({}));
        alert(d.error ?? `Gagal menghapus foto (${res.status}). Silakan coba lagi.`);
        return;
      }
      // Hapus dari state hanya setelah server konfirmasi sukses
      setPhotos((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setDeletingId(null);
    }
  };

  // ─────────────────────────────────────────
  // Edit caption
  // ─────────────────────────────────────────
  const startEditCaption = (photo: Photo) => {
    setEditingCaption(photo.id);
    setCaptionValue(photo.caption);
  };

  const saveCaption = async (id: number) => {
    try {
      const res = await fetch(`/api/photos/${id}`, {
        method:  "PATCH",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ caption: captionValue }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        alert(d.error ?? `Gagal menyimpan caption (${res.status}). Silakan coba lagi.`);
        return;
      }
      // Update UI hanya setelah server konfirmasi sukses
      setPhotos((prev) =>
        prev.map((p) => (p.id === id ? { ...p, caption: captionValue } : p))
      );
      setEditingCaption(null);
    } catch {
      alert("Terjadi kesalahan jaringan. Silakan coba lagi.");
    }
  };

  // ─────────────────────────────────────────
  // Hapus RSVP (soft delete)
  // ─────────────────────────────────────────
  const handleDeleteWish = async (id: number) => {
    if (!confirm("Sembunyikan RSVP ini dari halaman undangan?")) return;
    setDeletingWishId(id);
    try {
      const res = await fetch(`/api/wishes/${id}`, { method: "DELETE" });
      if (res.ok) {
        // Refetch halaman saat ini agar count & data akurat
        await fetchWishes(rsvpPage, showHiddenWishes);
      } else {
        const d = await res.json();
        alert(d.error ?? "Gagal menyembunyikan RSVP.");
      }
    } finally {
      setDeletingWishId(null);
    }
  };

  // ─────────────────────────────────────────
  // Restore RSVP
  // ─────────────────────────────────────────
  const handleRestoreWish = async (id: number) => {
    setRestoringWishId(id);
    try {
      const res = await fetch(`/api/wishes/${id}`, { method: "PATCH" });
      if (res.ok) {
        await fetchWishes(rsvpPage, showHiddenWishes);
      } else {
        const d = await res.json();
        alert(d.error ?? "Gagal merestore RSVP.");
      }
    } finally {
      setRestoringWishId(null);
    }
  };

  // ─────────────────────────────────────────
  // Save settings
  // SETTINGS_WHITELIST didefinisikan di module scope
  // (atas file) — dipakai di sini dan fetchSettings.
  // ─────────────────────────────────────────
  const handleSaveSettings = async () => {
    setSettingsSaving(true);
    setSettingsMsg(null);
    try {
      const raw = {
        ...settingsForm,
        love_story:    JSON.stringify(loveStory),
        bank_accounts: JSON.stringify(bankAccounts),
        bride_photos:  JSON.stringify(bridePhotos),
        groom_photos:  JSON.stringify(groomPhotos),
      };
      // Filter hanya key yang diizinkan — hindari key tak dikenal dari DB yang ikut masuk state
      const payload = Object.fromEntries(
        Object.entries(raw).filter(([k]) => SETTINGS_WHITELIST.has(k))
      );
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const d = await res.json();
      if (!res.ok) {
        console.error("[handleSaveSettings] error:", d);
        setSettingsMsg({ type: "err", text: `Error ${res.status}: ${d.error ?? "Gagal menyimpan."}` });
      } else {
        setSettingsMsg({ type: "ok", text: "✓ Settings berhasil disimpan!" });
        setTimeout(() => setSettingsMsg(null), 3000);
      }
    } catch (err) {
      console.error("[handleSaveSettings] catch:", err);
      setSettingsMsg({ type: "err", text: "Gagal menyimpan. Coba lagi." });
    } finally {
      setSettingsSaving(false);
    }
  };

  // ─────────────────────────────────────────
  // Upload foto mempelai
  // ─────────────────────────────────────────
  const handleUploadCouplePhoto = async (target: "bride" | "groom", file: File) => {
    setUploadingPhoto(target);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("target", target);
      const res = await fetch("/api/settings/upload-photo", { method: "POST", body: form });
      const d   = await res.json();
      if (res.ok && d.url) {
        const key = target === "bride" ? "bride_photo_url" : "groom_photo_url";
        setSettingsForm((prev) => ({ ...prev, [key]: d.url }));
        setSettingsMsg({ type: "ok", text: `✓ Foto ${target === "bride" ? "mempelai wanita" : "mempelai pria"} berhasil diupload!` });
        setTimeout(() => setSettingsMsg(null), 3000);
      } else {
        setSettingsMsg({ type: "err", text: d.error ?? "Upload gagal." });
      }
    } catch {
      setSettingsMsg({ type: "err", text: "Upload gagal. Coba lagi." });
    } finally {
      setUploadingPhoto(null);
    }
  };

  // ─────────────────────────────────────────
  // Multi-upload foto slideshow mempelai
  // ─────────────────────────────────────────
  const handleMultiPhotoUpload = async (files: FileList, target: "bride" | "groom") => {
    if (!files.length) return;
    setUploadingPhotos(target);
    try {
      const form = new FormData();
      Array.from(files).forEach((f) => form.append("files", f));
      form.append("target", target);
      const res = await fetch("/api/settings/upload-photos", { method: "POST", body: form });
      const d = await res.json();
      if (res.ok) {
        // Append URL baru ke array yang sudah ada — jangan replace.
        // Jika user upload dua kali secara berurutan, semua foto terkumpul.
        if (target === "bride") setBridePhotos((prev) => [...prev, ...d.urls]);
        else setGroomPhotos((prev) => [...prev, ...d.urls]);
        setSettingsMsg({ type: "ok", text: `✓ ${files.length} foto berhasil diupload!` });
        setTimeout(() => setSettingsMsg(null), 3000);
      } else {
        setSettingsMsg({ type: "err", text: d.error ?? "Upload gagal." });
      }
    } catch {
      setSettingsMsg({ type: "err", text: "Upload gagal." });
    } finally {
      setUploadingPhotos(null);
    }
  };

  // ─────────────────────────────────────────
  // Hapus foto slideshow mempelai
  // ─────────────────────────────────────────
  const handleDeletePhoto = async (target: "bride" | "groom", url: string) => {
    try {
      const res = await fetch("/api/settings/delete-photo", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, url }),
      });
      const d = await res.json();
      if (res.ok) {
        if (target === "bride") setBridePhotos(d.urls);
        else setGroomPhotos(d.urls);
      }
    } catch { /* silent */ }
  };

  // Reorder foto slideshow — geser item di index ke arah direction
  const reorderPhoto = (target: "bride" | "groom", index: number, direction: "left" | "right") => {
    const set = target === "bride" ? setBridePhotos : setGroomPhotos;
    set((prev) => {
      const arr = [...prev];
      const swapIdx = direction === "left" ? index - 1 : index + 1;
      if (swapIdx < 0 || swapIdx >= arr.length) return prev;
      [arr[index], arr[swapIdx]] = [arr[swapIdx], arr[index]];
      return arr;
    });
  };
  const addStoryItem = () =>
    setLoveStory((prev) => [...prev, { year: "", title: "", icon: "💙", text: "" }]);
  const removeStoryItem = (idx: number) =>
    setLoveStory((prev) => prev.filter((_, i) => i !== idx));
  const updateStoryItem = (idx: number, field: keyof LoveStoryItem, value: string) =>
    setLoveStory((prev) => prev.map((item, i) => i === idx ? { ...item, [field]: value } : item));

  // Bank account helpers
  const addBankAccount = () =>
    setBankAccounts((prev) => [...prev, { id: `bank-${Date.now()}`, bank: "", number: "", holder: "", logo_key: "" }]);
  const removeBankAccount = (idx: number) =>
    setBankAccounts((prev) => prev.filter((_, i) => i !== idx));
  const updateBankAccount = (idx: number, field: keyof BankAccount, value: string) =>
    setBankAccounts((prev) => prev.map((item, i) => i === idx ? { ...item, [field]: value } : item));

  // ─────────────────────────────────────────
  // Logout
  // ─────────────────────────────────────────
  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  // ─────────────────────────────────────────
  // Stats — dari server (mencakup semua halaman, bukan hanya halaman aktif)
  // ─────────────────────────────────────────
  const statsHadir      = rsvpStats.hadir;
  const statsTidak      = rsvpStats.tidak_hadir;
  const statsRagu       = rsvpStats.masih_ragu;
  const statsTotalTamu  = rsvpStats.total_tamu;

  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  useEffect(() => {
    fetch("/api/visitor")
      .then((r) => r.json())
      .then((d) => { if (typeof d.count === "number") setVisitorCount(d.count); })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex" style={{ background: "#F0F4F8" }}>

      {/* ═══════════════════════════════════════
          SIDEBAR
          ═══════════════════════════════════════ */}

      {/* Overlay mobile */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: sidebarOpen ? 0 : "-100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed inset-y-0 left-0 z-40 w-64 flex flex-col lg:hidden"
        style={{
          background: "linear-gradient(180deg, var(--color-dark) 0%, var(--color-dark-mid) 100%)",
          boxShadow: "4px 0 24px rgba(0,0,0,0.18)",
        }}
      >
        {/* Logo area */}
        <div className="px-6 py-6 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(var(--rgb-primary),0.2)", border: "1px solid rgba(var(--rgb-primary),0.35)" }}>
              <FaHeart className="text-sm" style={{ color: "var(--color-primary-light)" }} />
            </div>
            <div>
              <p className="font-heading font-bold text-white text-sm leading-tight">Admin Panel</p>
              <p className="font-sans text-[11px] leading-tight" style={{ color: "rgba(125,184,232,0.6)" }}>Mona &amp; Bana</p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {([
            { key: "dashboard", label: "Dashboard",      icon: <FaChartBar />,  badge: null },
            { key: "rsvp",      label: "RSVP & Ucapan",  icon: <FaEnvelope />,  badge: wishes.filter(w => !w.deleted_at).length || null },
            { key: "galeri",    label: "Galeri Foto",     icon: <FaImages />,    badge: photos.length || null },
            { key: "settings",  label: "Konten",          icon: <FaCog />,       badge: null },
            { key: "tema",      label: "Tema & Template", icon: <FaPalette />,   badge: null },
            { key: "blast",     label: "Blast WA",        icon: <FaWhatsapp />,  badge: guestList.length || null },
          ] as const).map((item) => {
            const isActive = tab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => { setTab(item.key); setSidebarOpen(false); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans text-sm font-medium transition-all duration-200 text-left"
                style={{
                  background: isActive ? "rgba(var(--rgb-primary),0.2)" : "transparent",
                  color: isActive ? "var(--color-primary-light)" : "rgba(255,255,255,0.55)",
                  border: isActive ? "1px solid rgba(var(--rgb-primary),0.3)" : "1px solid transparent",
                }}
                onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)"; }}
                onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
              >
                <span className={`text-sm flex-shrink-0 ${isActive ? "text-blue-400" : "text-white/40"}`}>{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {item.badge !== null && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{ background: isActive ? "rgba(var(--rgb-primary),0.35)" : "rgba(255,255,255,0.12)", color: isActive ? "var(--color-primary-light)" : "rgba(255,255,255,0.5)" }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom: user info + logout */}
        <div className="px-4 py-4 border-t space-y-1" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans text-xs font-medium transition-all duration-200"
            style={{ color: "rgba(255,255,255,0.4)", display: "flex" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(var(--rgb-primary-light),0.9)"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(var(--rgb-primary),0.1)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
          >
            <FaExternalLinkAlt className="text-xs" />
            <span>Lihat Site</span>
          </a>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans text-xs font-medium transition-all duration-200"
            style={{ color: "rgba(255,255,255,0.4)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(239,68,68,0.8)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.08)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.4)"; (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
          >
            <FaSignOutAlt className="text-sm" />
            <span>Keluar</span>
          </button>
        </div>
      </motion.aside>

      {/* Sidebar Desktop — static, selalu tampil di lg+ */}
      <aside
        className="hidden lg:flex flex-col w-64 flex-shrink-0 sticky top-0 h-screen"
        style={{
          background: "linear-gradient(180deg, var(--color-dark) 0%, var(--color-dark-mid) 100%)",
          boxShadow: "4px 0 24px rgba(0,0,0,0.12)",
        }}
      >
        {/* Logo area */}
        <div className="px-6 py-6 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(var(--rgb-primary),0.2)", border: "1px solid rgba(var(--rgb-primary),0.35)" }}>
              <FaHeart className="text-sm" style={{ color: "var(--color-primary-light)" }} />
            </div>
            <div>
              <p className="font-heading font-bold text-white text-sm leading-tight">Admin Panel</p>
              <p className="font-sans text-[11px] leading-tight" style={{ color: "rgba(125,184,232,0.6)" }}>Mona &amp; Bana</p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {([
            { key: "dashboard", label: "Dashboard",      icon: <FaChartBar />,  badge: null },
            { key: "rsvp",      label: "RSVP & Ucapan",  icon: <FaEnvelope />,  badge: wishes.filter(w => !w.deleted_at).length || null },
            { key: "galeri",    label: "Galeri Foto",     icon: <FaImages />,    badge: photos.length || null },
            { key: "settings",  label: "Konten",          icon: <FaCog />,       badge: null },
            { key: "tema",      label: "Tema & Template", icon: <FaPalette />,   badge: null },
            { key: "blast",     label: "Blast WA",        icon: <FaWhatsapp />,  badge: guestList.length || null },
          ] as const).map((item) => {
            const isActive = tab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setTab(item.key)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans text-sm font-medium transition-all duration-200 text-left"
                style={{
                  background: isActive ? "rgba(var(--rgb-primary),0.2)" : "transparent",
                  color: isActive ? "var(--color-primary-light)" : "rgba(255,255,255,0.55)",
                  border: isActive ? "1px solid rgba(var(--rgb-primary),0.3)" : "1px solid transparent",
                }}
                onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)"; }}
                onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
              >
                <span className={`text-sm flex-shrink-0 ${isActive ? "text-blue-400" : "text-white/40"}`}>{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {item.badge !== null && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{ background: isActive ? "rgba(var(--rgb-primary),0.35)" : "rgba(255,255,255,0.12)", color: isActive ? "var(--color-primary-light)" : "rgba(255,255,255,0.5)" }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-4 py-4 border-t space-y-1" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans text-xs font-medium transition-all duration-200"
            style={{ color: "rgba(255,255,255,0.4)", display: "flex" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(var(--rgb-primary-light),0.9)"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(var(--rgb-primary),0.1)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
          >
            <FaExternalLinkAlt className="text-xs" />
            <span>Lihat Site</span>
          </a>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans text-xs font-medium transition-all duration-200"
            style={{ color: "rgba(255,255,255,0.4)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(239,68,68,0.8)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.08)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.4)"; (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
          >
            <FaSignOutAlt className="text-sm" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* ═══════════════════════════════════════
          MAIN CONTENT AREA
          ═══════════════════════════════════════ */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <header className="sticky top-0 z-20 flex items-center gap-4 px-5 py-3.5"
          style={{ background: "rgba(240,244,248,0.92)", borderBottom: "1px solid rgba(0,0,0,0.07)", backdropFilter: "blur(8px)" }}>
          {/* Hamburger — mobile only */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-200 transition-colors"
          >
            <FaBars />
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2">
            <span className="font-sans text-xs text-gray-400">Admin</span>
            <span className="text-gray-300">/</span>
            <span className="font-sans text-sm font-semibold text-gray-700">
              { tab === "dashboard" ? "Dashboard" : tab === "rsvp" ? "RSVP & Ucapan" : tab === "galeri" ? "Galeri Foto" : tab === "settings" ? "Konten" : tab === "blast" ? "Blast WA" : "Tema & Template" }
            </span>
          </div>

          <div className="flex-1" />

          {/* Visitor badge */}
          {visitorCount !== null && (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full font-sans text-xs font-medium"
              style={{ background: "rgba(124,58,237,0.08)", color: "#7c3aed", border: "1px solid rgba(124,58,237,0.15)" }}>
              <span>👁</span>
              <span>{visitorCount} kunjungan</span>
            </div>
          )}
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-5 sm:p-6">

          {/* ══════════════════════════════════
              DASHBOARD TAB
              ══════════════════════════════════ */}
          <AnimatePresence mode="wait">
            {tab === "dashboard" && (
              <motion.div key="dashboard" variants={tabVariants} initial="initial" animate="animate" exit="exit">
                <motion.div variants={containerVariants} initial="initial" animate="animate" className="space-y-6">

                  {/* Greeting */}
                  <motion.div variants={itemVariants}>
                    <h1 className="font-heading font-bold text-2xl text-gray-800">Selamat datang 👋</h1>
                    <p className="font-sans text-sm text-gray-500 mt-0.5">Ringkasan undangan Mona &amp; Bana</p>
                  </motion.div>

                  {/* Stat cards */}
                  <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { label: "Total Kunjungan", value: visitorCount ?? "—", color: "#7c3aed", bg: "rgba(124,58,237,0.06)", icon: "👁", border: "rgba(124,58,237,0.12)" },
                      { label: "Konfirmasi Hadir",  value: statsHadir,          color: "#16a34a", bg: "rgba(22,163,74,0.06)",   icon: "✅", border: "rgba(22,163,74,0.12)" },
                      { label: "Tidak Hadir",       value: statsTidak,          color: "#dc2626", bg: "rgba(220,38,38,0.06)",   icon: "❌", border: "rgba(220,38,38,0.12)" },
                      { label: "Masih Ragu",        value: statsRagu,           color: "#d97706", bg: "rgba(217,119,6,0.06)",   icon: "🤔", border: "rgba(217,119,6,0.12)" },
                      { label: "Estimasi Tamu",     value: statsTotalTamu,      color: "#2C72C0", bg: "rgba(44,114,192,0.06)",  icon: "👥", border: "rgba(44,114,192,0.12)" },
                      { label: "Foto Galeri",       value: photos.length,       color: "#0891b2", bg: "rgba(8,145,178,0.06)",   icon: "🖼️", border: "rgba(8,145,178,0.12)" },
                    ].map((s) => (
                      <motion.div key={s.label}
                        whileHover={{ y: -2, transition: { duration: 0.15 } }}
                        className="bg-white rounded-2xl p-5"
                        style={{ border: `1px solid ${s.border}`, boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}>
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                            style={{ background: s.bg }}>
                            {s.icon}
                          </div>
                        </div>
                        <p className="font-heading font-bold text-3xl mb-1" style={{ color: s.color }}>{s.value}</p>
                        <p className="font-sans text-xs text-gray-500">{s.label}</p>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* RSVP breakdown + recent wishes */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                    {/* Donut-style attendance breakdown */}
                    <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6"
                      style={{ border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}>
                      <h3 className="font-heading font-semibold text-base text-gray-800 mb-5">Distribusi Kehadiran</h3>
                      {(() => {
                        const total = statsHadir + statsTidak + statsRagu;
                        if (total === 0) return (
                          <div className="flex flex-col items-center justify-center py-8 text-gray-300">
                            <FaUsers className="text-4xl mb-2" />
                            <p className="font-sans text-sm">Belum ada respons</p>
                          </div>
                        );
                        const bars = [
                          { label: "Hadir",       value: statsHadir, pct: Math.round(statsHadir / total * 100), color: "#16a34a" },
                          { label: "Tidak Hadir", value: statsTidak, pct: Math.round(statsTidak / total * 100), color: "#dc2626" },
                          { label: "Masih Ragu",  value: statsRagu,  pct: Math.round(statsRagu  / total * 100), color: "#d97706" },
                        ];
                        return (
                          <div className="space-y-4">
                            {bars.map((b) => (
                              <div key={b.label}>
                                <div className="flex items-center justify-between mb-1.5">
                                  <span className="font-sans text-sm text-gray-600">{b.label}</span>
                                  <span className="font-sans text-sm font-bold" style={{ color: b.color }}>{b.value} <span className="font-normal text-gray-400 text-xs">({b.pct}%)</span></span>
                                </div>
                                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${b.pct}%` }}
                                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                                    className="h-full rounded-full"
                                    style={{ background: b.color }}
                                  />
                                </div>
                              </div>
                            ))}
                            <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between">
                              <span className="font-sans text-xs text-gray-400">Total respons</span>
                              <span className="font-sans text-sm font-bold text-gray-700">{total} tamu</span>
                            </div>
                          </div>
                        );
                      })()}
                    </motion.div>

                    {/* Recent RSVP */}
                    <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6"
                      style={{ border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}>
                      <div className="flex items-center justify-between mb-5">
                        <h3 className="font-heading font-semibold text-base text-gray-800">RSVP Terbaru</h3>
                        <button onClick={() => setTab("rsvp")}
                          className="font-sans text-xs text-blue-500 hover:text-blue-700 font-semibold transition-colors">
                          Lihat Semua →
                        </button>
                      </div>
                      {wishes.filter(w => !w.deleted_at).length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-8 text-gray-300">
                          <FaEnvelope className="text-4xl mb-2" />
                          <p className="font-sans text-sm">Belum ada RSVP</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {wishes.filter(w => !w.deleted_at).slice(0, 5).map((w) => (
                            <div key={w.id} className="flex items-start gap-3 p-3 rounded-xl"
                              style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.05)" }}>
                              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-sans font-bold text-sm text-white"
                                style={{ background: w.attendance === "hadir" ? "#16a34a" : w.attendance === "tidak_hadir" ? "#dc2626" : "#d97706" }}>
                                {w.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <p className="font-sans text-sm font-semibold text-gray-800 truncate">{w.name}</p>
                                  <AttendanceBadge attendance={w.attendance} />
                                </div>
                                {w.message && (
                                  <p className="font-sans text-xs text-gray-400 mt-0.5 truncate italic">"{w.message}"</p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </div>

                </motion.div>
              </motion.div>
            )}

          {/* ══════════════════════════════════
              Tab: GALERI
              ══════════════════════════════════ */}
          {tab === "galeri" && (
            <motion.div key="galeri"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {/* Upload area */}
              <div
                className="mb-6 p-6 text-center border-2 border-dashed cursor-pointer hover:border-blue-500 transition-colors"
                style={{ borderColor: "rgba(74,144,217,0.25)", background: "rgba(74,144,217,0.02)" }}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleUpload}
                />
                {uploading ? (
                  <div className="flex flex-col items-center gap-2 text-blue-600">
                    <FaSpinner className="animate-spin text-2xl" />
                    <p className="font-sans text-sm">Mengunggah ke Cloudinary...</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <FaUpload className="text-3xl text-blue-500/50" />
                    <p className="font-sans text-sm font-medium text-gray-600">
                      Klik untuk upload foto
                    </p>
                    <p className="font-sans text-xs">PNG, JPG, WEBP — maksimal 10MB per file</p>
                    <p className="font-sans text-xs text-gray-400">
                      Bisa pilih banyak foto sekaligus
                    </p>
                  </div>
                )}
              </div>

              {uploadError && (
                <p className="mb-4 font-sans text-sm text-red-600 px-3 py-2"
                  style={{ background: "rgba(220,38,38,0.06)", border: "1px solid rgba(220,38,38,0.2)" }}>
                  ⚠ {uploadError}
                </p>
              )}

              {/* Grid foto */}
              {photosLoading ? (
                <div className="flex justify-center py-16">
                  <FaSpinner className="animate-spin text-blue-600 text-3xl" />
                </div>
              ) : photos.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <FaImages className="text-5xl mx-auto mb-3 opacity-30" />
                  <p className="font-sans text-sm">Belum ada foto. Upload sekarang!</p>
                </div>
              ) : (
                <motion.div
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                >
                  {photos.map((photo) => (
                    <motion.div
                      key={photo.id}
                      variants={itemVariants}
                      className="group relative bg-gray-100 overflow-hidden"
                      style={{ aspectRatio: "1", border: "1px solid rgba(0,0,0,0.08)" }}
                      whileHover={{ scale: 1.02, transition: { duration: 0.18 } }}
                    >
                      <Image
                        src={photo.url}
                        alt={photo.caption || "Foto"}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, 25vw"
                      />

                      {/* Overlay aksi */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/55 transition-all duration-200 flex flex-col items-center justify-center gap-2">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                          {/* Edit caption */}
                          <button
                            onClick={() => startEditCaption(photo)}
                            className="p-2 bg-white/90 text-gray-700 hover:bg-blue-500 hover:text-white transition-colors"
                            title="Edit caption"
                          >
                            <FaEdit className="text-sm" />
                          </button>
                          {/* Hapus */}
                          <button
                            onClick={() => handleDelete(photo.id)}
                            disabled={deletingId === photo.id}
                            className="p-2 bg-white/90 text-red-500 hover:bg-red-500 hover:text-white transition-colors disabled:opacity-50"
                            title="Hapus foto"
                          >
                            {deletingId === photo.id
                              ? <FaSpinner className="text-sm animate-spin" />
                              : <FaTrash className="text-sm" />
                            }
                          </button>
                        </div>
                      </div>

                      {/* Caption badge */}
                      {photo.caption && (
                        <div className="absolute bottom-0 left-0 right-0 px-2 py-1 bg-black/60">
                          <p className="font-sans text-white text-xs truncate">{photo.caption}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Modal edit caption */}
              <AnimatePresence>
                {editingCaption !== null && (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
                    onClick={() => setEditingCaption(null)}
                  >
                    <motion.div
                      initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }}
                      className="bg-white p-6 w-full max-w-sm shadow-2xl"
                      style={{ border: "1px solid rgba(74,144,217,0.4)", borderRadius: "20px" }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <h3 className="font-heading font-semibold mb-4" style={{ color: "#1A3A5C" }}>Edit Caption</h3>
                      <input
                        type="text"
                        value={captionValue}
                        onChange={(e) => setCaptionValue(e.target.value)}
                        placeholder="Caption foto..."
                        maxLength={255}
                        className="w-full px-3 py-2 font-sans text-sm border focus:outline-none mb-4 rounded-lg"
                        style={{ borderColor: "rgba(74,144,217,0.3)" }}
                        autoFocus
                        onKeyDown={(e) => e.key === "Enter" && saveCaption(editingCaption)}
                      />
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => setEditingCaption(null)}
                          className="flex items-center gap-1 px-4 py-2 font-sans text-sm text-gray-600 border rounded-full hover:bg-gray-50">
                          <FaTimes /> Batal
                        </button>
                        <button onClick={() => saveCaption(editingCaption)}
                          className="flex items-center gap-1 px-4 py-2 font-sans text-sm text-white font-semibold rounded-full"
                          style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-dark-light))", border: "1px solid rgba(125,184,232,0.5)" }}>
                          <FaSave /> Simpan
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ══════════════════════════════════
              Tab: RSVP
              ══════════════════════════════════ */}
          {tab === "rsvp" && (
            <motion.div key="rsvp"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {wishesLoading ? (
                <div className="flex justify-center py-16">
                  <FaSpinner className="animate-spin text-blue-600 text-3xl" />
                </div>
              ) : rsvpTotal === 0 && rsvpStats.total_hidden === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <FaUsers className="text-5xl mx-auto mb-3 opacity-30" />
                  <p className="font-sans text-sm">Belum ada tamu yang RSVP.</p>
                </div>
              ) : rsvpTotal === 0 && rsvpStats.total_hidden > 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <FaUsers className="text-5xl mx-auto mb-3 opacity-30" />
                  <p className="font-sans text-sm mb-3">Semua respons disembunyikan ({rsvpStats.total_hidden} tersembunyi).</p>
                  <button
                    type="button"
                    onClick={() => { setRsvpPage(1); setShowHiddenWishes(true); }}
                    className="inline-flex items-center gap-2 px-4 py-2 font-sans text-xs font-semibold rounded-xl border transition-all bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100"
                  >
                    <FaEye /> Tampilkan yang disembunyikan
                  </button>
                </div>
              ) : (
                <div className="bg-white shadow-sm overflow-hidden"
                  style={{ border: "1px solid rgba(0,0,0,0.08)" }}>

                  {/* ── Filter toggle + count ── */}
                  <div className="px-4 py-3 flex items-center justify-between border-b bg-gray-50/80"
                    style={{ borderColor: "rgba(0,0,0,0.07)" }}>
                    <span className="font-sans text-xs text-gray-500">
                      {rsvpStats.total_hidden > 0
                        ? `${rsvpTotal} ${showHiddenWishes ? "tampil (termasuk hidden)" : "respons"} · ${rsvpStats.total_hidden} disembunyikan`
                        : `${rsvpTotal} respons`
                      }
                    </span>
                    {rsvpStats.total_hidden > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setRsvpPage(1);
                          setShowHiddenWishes((v) => !v);
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-sans text-xs font-semibold border transition-all ${
                          showHiddenWishes
                            ? "bg-amber-50 text-amber-700 border-amber-300"
                            : "bg-gray-100 text-gray-500 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {showHiddenWishes ? <FaEye /> : <FaEyeSlash />}
                        {showHiddenWishes ? "Sembunyikan yang hidden" : "Tampilkan yang disembunyikan"}
                      </button>
                    )}
                  </div>

                  {/* Table header */}
                  <div className="hidden sm:grid grid-cols-[1fr_130px_60px_2fr_140px_44px] gap-4 px-4 py-3 bg-gray-50 border-b"
                    style={{ borderColor: "rgba(0,0,0,0.08)" }}>
                    {["Nama", "Kehadiran", "Tamu", "Ucapan", "Tanggal & Waktu", ""].map((h) => (
                      <span key={h} className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Rows */}
                  <motion.div
                    className="divide-y divide-gray-100"
                    variants={containerVariants}
                    initial="initial"
                    animate="animate"
                  >
                    {wishes
                      .map((wish) => {
                        const isHidden = !!wish.deleted_at;
                        return (
                          <motion.div key={wish.id}
                            variants={itemVariants}
                            className={`grid grid-cols-1 sm:grid-cols-[1fr_130px_60px_2fr_140px_44px] gap-2 sm:gap-4 px-4 py-4 transition-colors ${
                              isHidden ? "bg-gray-50/80 opacity-60" : "hover:bg-gray-50"
                            }`}
                          >
                            {/* Nama + badge disembunyikan */}
                            <div className="flex items-center gap-2">
                              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                                style={{ background: isHidden ? "#9ca3af" : "linear-gradient(135deg, #4A90D9, #2C5282)" }}>
                                {wish.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <span className="font-sans text-sm font-medium text-gray-800 truncate block">
                                  {wish.name}
                                </span>
                                {isHidden && (
                                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-sans font-semibold rounded bg-amber-100 text-amber-700 border border-amber-200 mt-0.5">
                                    <FaEyeSlash className="text-[9px]" /> Disembunyikan
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Kehadiran */}
                            <div className="flex items-center">
                              <AttendanceBadge attendance={wish.attendance} />
                            </div>

                            {/* Jumlah tamu */}
                            <div className="flex items-center">
                              {wish.attendance === "hadir" ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-sans font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                                  {wish.guest_count ?? 1}
                                </span>
                              ) : (
                                <span className="text-gray-300 text-xs">—</span>
                              )}
                            </div>

                            {/* Pesan */}
                            <p className={`font-sans text-sm leading-relaxed line-clamp-2 sm:line-clamp-3 ${isHidden ? "text-gray-400" : "text-gray-600"}`}>
                              {wish.message}
                            </p>

                            {/* Tanggal & Waktu */}
                            <div className="flex flex-col justify-center sm:items-end gap-0.5">
                              <span className="font-sans text-xs text-gray-500">
                                {new Date(wish.created_at).toLocaleDateString("id-ID", {
                                  day: "numeric", month: "short", year: "numeric",
                                })}
                              </span>
                              <span className="font-sans text-xs text-gray-400">
                                {new Date(wish.created_at).toLocaleTimeString("id-ID", {
                                  hour: "2-digit", minute: "2-digit",
                                })}
                              </span>
                            </div>

                            {/* Aksi: sembunyikan / restore */}
                            <div className="flex items-center justify-end sm:justify-center">
                              {isHidden ? (
                                <button
                                  onClick={() => handleRestoreWish(wish.id)}
                                  disabled={restoringWishId === wish.id}
                                  title="Tampilkan kembali"
                                  className="p-1.5 rounded-lg text-amber-400 hover:text-green-600 hover:bg-green-50 transition-colors disabled:opacity-40"
                                >
                                  {restoringWishId === wish.id
                                    ? <FaSpinner className="text-sm animate-spin" />
                                    : <FaEye className="text-sm" />
                                  }
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleDeleteWish(wish.id)}
                                  disabled={deletingWishId === wish.id}
                                  title="Sembunyikan dari undangan"
                                  className="p-1.5 rounded-lg text-gray-300 hover:text-amber-500 hover:bg-amber-50 transition-colors disabled:opacity-40"
                                >
                                  {deletingWishId === wish.id
                                    ? <FaSpinner className="text-sm animate-spin" />
                                    : <FaEyeSlash className="text-sm" />
                                  }
                                </button>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                  </motion.div>

                  <div className="px-4 py-3 bg-gray-50 border-t flex items-center justify-between"
                    style={{ borderColor: "rgba(0,0,0,0.08)" }}>
                    <span className="font-sans text-xs text-gray-400">
                      {rsvpTotal} respons diterima
                      {rsvpStats.total_hidden > 0 && (
                        <span className="ml-1 text-amber-500">
                          ({rsvpStats.total_hidden} disembunyikan)
                        </span>
                      )}
                    </span>
                    <span className="font-sans text-xs font-semibold text-blue-700">
                      Total tamu konfirmasi hadir: {statsTotalTamu} orang
                    </span>
                  </div>

                  {/* ── Pagination ── */}
                  {rsvpTotalPages > 1 && (
                    <div className="px-4 py-3 bg-white border-t flex items-center justify-between flex-wrap gap-3"
                      style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                      <p className="font-sans text-xs text-gray-400">
                        Halaman <strong className="text-gray-600">{rsvpPage}</strong> dari <strong className="text-gray-600">{rsvpTotalPages}</strong>
                        {" · "}menampilkan <strong className="text-gray-600">
                          {(rsvpPage - 1) * RSVP_PAGE_SIZE + 1}–{Math.min(rsvpPage * RSVP_PAGE_SIZE, rsvpTotal)}
                        </strong> dari <strong className="text-gray-600">{rsvpTotal}</strong>
                      </p>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setRsvpPage((p) => Math.max(1, p - 1))}
                          disabled={rsvpPage === 1 || wishesLoading}
                          className="w-8 h-8 flex items-center justify-center rounded-lg font-sans text-xs font-semibold transition-all disabled:opacity-30"
                          style={{ background: "rgba(0,0,0,0.04)", color: "#374151" }}
                        >
                          <FaArrowLeft className="text-[10px]" />
                        </button>

                        {Array.from({ length: rsvpTotalPages }, (_, i) => i + 1)
                          .filter((p) => p === 1 || p === rsvpTotalPages || Math.abs(p - rsvpPage) <= 1)
                          .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                            if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...");
                            acc.push(p);
                            return acc;
                          }, [])
                          .map((p, idx) =>
                            p === "..." ? (
                              <span key={`e-${idx}`} className="w-8 h-8 flex items-center justify-center font-sans text-xs text-gray-400">…</span>
                            ) : (
                              <button
                                key={p}
                                onClick={() => setRsvpPage(p as number)}
                                disabled={wishesLoading}
                                className="w-8 h-8 flex items-center justify-center rounded-lg font-sans text-xs font-semibold transition-all disabled:opacity-60"
                                style={{
                                  background: rsvpPage === p
                                    ? "linear-gradient(135deg, #4A90D9, #2C5282)"
                                    : "rgba(0,0,0,0.04)",
                                  color: rsvpPage === p ? "#fff" : "#374151",
                                }}
                              >
                                {p}
                              </button>
                            )
                          )
                        }

                        <button
                          onClick={() => setRsvpPage((p) => Math.min(rsvpTotalPages, p + 1))}
                          disabled={rsvpPage === rsvpTotalPages || wishesLoading}
                          className="w-8 h-8 flex items-center justify-center rounded-lg font-sans text-xs font-semibold transition-all disabled:opacity-30"
                          style={{ background: "rgba(0,0,0,0.04)", color: "#374151" }}
                        >
                          <FaArrowRight className="text-[10px]" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* ══════════════════════════════════
              Tab: SETTINGS
              ══════════════════════════════════ */}
          {tab === "settings" && (
            <motion.div key="settings"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {settingsLoading ? (
                <div className="flex justify-center py-16">
                  <FaSpinner className="animate-spin text-blue-600 text-3xl" />
                </div>
              ) : (
                <motion.div
                  className="space-y-8 max-w-3xl"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                >

                  {/* Toast notifikasi — fixed pojok kanan bawah */}

                  {/* ── Mempelai Wanita ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-5" style={{ color: "#1A3A5C" }}>👰 Mempelai Wanita</h3>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden bg-blue-50 flex-shrink-0" style={{ border: "2px solid rgba(74,144,217,0.4)" }}>
                        {settingsForm.bride_photo_url
                          ? <Image src={settingsForm.bride_photo_url} alt="Bride" fill className="object-cover" sizes="80px" />
                          : <div className="w-full h-full flex items-center justify-center text-blue-300 text-2xl">👤</div>}
                      </div>
                      <div>
                        <p className="font-sans text-xs text-gray-500 mb-2">Foto Mempelai Wanita</p>
                        <input ref={bridePhotoRef} type="file" accept="image/*" className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleUploadCouplePhoto("bride", f);
                            // Reset value agar file yang sama bisa dipilih ulang
                            e.target.value = "";
                          }} />
                        <button onClick={() => bridePhotoRef.current?.click()} disabled={uploadingPhoto === "bride"}
                          className="flex items-center gap-2 px-3 py-1.5 font-sans text-xs font-semibold rounded-full disabled:opacity-60"
                          style={{ background: "rgba(74,144,217,0.1)", color: "#1A3A5C", border: "1px solid rgba(74,144,217,0.3)" }}>
                          {uploadingPhoto === "bride" ? <FaSpinner className="animate-spin" /> : <FaUpload />}
                          {uploadingPhoto === "bride" ? "Mengupload..." : "Upload Foto"}
                        </button>
                      </div>
                    </div>

                    {/* Foto Slideshow Mempelai Wanita */}
                    <div className="mt-4">
                      <p className="font-sans text-xs text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <FaImages className="text-blue-400" /> Foto Slideshow ({bridePhotos.length} foto)
                      </p>
                      {/* Grid preview foto yang sudah upload */}
                      {bridePhotos.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 mb-3">
                          {bridePhotos.map((url, i) => (
                            <div key={i} className="relative group rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                              <img src={url} alt={`Foto ${i + 1}`} className="w-full h-full object-cover" />
                              {/* Overlay tombol aksi */}
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200" />
                              {/* Hapus */}
                              <button
                                onClick={() => handleDeletePhoto("bride", url)}
                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                                title="Hapus foto"
                              >
                                <FaTimes className="text-xs" />
                              </button>
                              {/* Nomor urut */}
                              <span className="absolute top-1 left-1 bg-black/50 text-white text-xs px-1.5 py-0.5 rounded font-sans font-semibold">{i + 1}</span>
                              {/* Tombol reorder — muncul saat hover */}
                              <div className="absolute bottom-1 inset-x-0 flex justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <button
                                  onClick={() => reorderPhoto("bride", i, "left")}
                                  disabled={i === 0}
                                  className="bg-white/90 text-gray-700 rounded-full p-1 disabled:opacity-30 hover:bg-white transition-colors"
                                  title="Geser ke kiri"
                                >
                                  <FaArrowLeft className="text-xs" />
                                </button>
                                <button
                                  onClick={() => reorderPhoto("bride", i, "right")}
                                  disabled={i === bridePhotos.length - 1}
                                  className="bg-white/90 text-gray-700 rounded-full p-1 disabled:opacity-30 hover:bg-white transition-colors"
                                  title="Geser ke kanan"
                                >
                                  <FaArrowRight className="text-xs" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {/* Tombol upload multiple */}
                      <label className="flex items-center gap-2 px-3 py-2 font-sans text-xs font-semibold rounded-xl cursor-pointer transition-all" style={{ background: "rgba(74,144,217,0.08)", border: "1.5px dashed rgba(74,144,217,0.4)", color: "#1A3A5C" }}>
                        {uploadingPhotos === "bride" ? <FaSpinner className="animate-spin" /> : <FaUpload />}
                        {uploadingPhotos === "bride" ? "Mengupload..." : "Tambah Foto (bisa pilih banyak)"}
                        <input type="file" accept="image/*" multiple className="hidden"
                          disabled={uploadingPhotos !== null}
                          onChange={(e) => e.target.files && handleMultiPhotoUpload(e.target.files, "bride")} />
                      </label>
                      <p className="font-sans text-xs text-gray-400 mt-1">Hover foto untuk reorder (← →) atau hapus. Foto pertama tampil duluan di slideshow.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { key: "bride_nickname", label: "Nama Panggilan" },
                        { key: "bride_fullname",  label: "Nama Lengkap" },
                        { key: "bride_father",    label: "Nama Ayah" },
                        { key: "bride_mother",    label: "Nama Ibu" },
                        { key: "bride_tribe",     label: "Suku" },
                        { key: "bride_child_order", label: "Anak (mis. Putri pertama, Putri kedua)" },
                      ].map(({ key, label }) => (
                        <div key={key}>
                          <label className="block font-sans text-xs text-gray-500 mb-1 uppercase tracking-wider">{label}</label>
                          <input type="text" value={settingsForm[key as keyof SettingsForm]}
                            onChange={(e) => setSettingsForm((p) => ({ ...p, [key]: e.target.value }))}
                            className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none focus:border-blue-400"
                            style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                        </div>
                      ))}
                      <div className="flex items-center gap-3 col-span-full">
                        <input type="checkbox" id="bride_deceased"
                          checked={settingsForm.bride_mother_deceased === "1"}
                          onChange={(e) => setSettingsForm((p) => ({ ...p, bride_mother_deceased: e.target.checked ? "1" : "0" }))}
                          className="w-4 h-4 accent-blue-600" />
                        <label htmlFor="bride_deceased" className="font-sans text-sm text-gray-600">Ibu sudah almarhum/ah</label>
                      </div>
                    </div>

                    {/* Sosial Media Mempelai Wanita */}
                    <div className="mt-5 p-4 rounded-xl" style={{ background: "rgba(74,144,217,0.04)", border: "1px solid rgba(74,144,217,0.12)" }}>
                      <div className="flex items-center justify-between mb-3">
                        <p className="font-sans text-xs text-gray-500 uppercase tracking-wider">Sosial Media</p>
                        <button
                          type="button"
                          onClick={() => setSettingsForm((p) => ({ ...p, show_bride_socmed: p.show_bride_socmed === "1" ? "0" : "1" }))}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-sans text-xs font-semibold transition-all border ${settingsForm.show_bride_socmed === "1" ? "bg-blue-100 text-blue-700 border-blue-300" : "bg-gray-100 text-gray-500 border-gray-200"}`}
                        >
                          {settingsForm.show_bride_socmed === "1" ? <FaEye /> : <FaEyeSlash />}
                          {settingsForm.show_bride_socmed === "1" ? "Tampil" : "Disembunyikan"}
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          { key: "bride_ig",     label: "Instagram",  icon: <FaInstagram className="text-pink-500" />,   placeholder: "@username" },
                          { key: "bride_fb",     label: "Facebook",   icon: <FaFacebook className="text-blue-600" />,    placeholder: "username atau URL" },
                          { key: "bride_x",      label: "X (Twitter)", icon: <FaXTwitter className="text-gray-800" />,  placeholder: "@username" },
                          { key: "bride_tiktok", label: "TikTok",     icon: <FaTiktok className="text-gray-800" />,      placeholder: "@username" },
                        ].map(({ key, label, icon, placeholder }) => (
                          <div key={key}>
                            <label className="flex items-center gap-1.5 font-sans text-xs text-gray-500 mb-1">
                              {icon} {label}
                            </label>
                            <input type="text" value={settingsForm[key as keyof SettingsForm]}
                              onChange={(e) => setSettingsForm((p) => ({ ...p, [key]: e.target.value }))}
                              placeholder={placeholder}
                              className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none focus:border-blue-400"
                              style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.section>

                  {/* ── Mempelai Pria ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-5" style={{ color: "#1A3A5C" }}>🤵 Mempelai Pria</h3>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden bg-blue-50 flex-shrink-0" style={{ border: "2px solid rgba(74,144,217,0.4)" }}>
                        {settingsForm.groom_photo_url
                          ? <Image src={settingsForm.groom_photo_url} alt="Groom" fill className="object-cover" sizes="80px" />
                          : <div className="w-full h-full flex items-center justify-center text-blue-300 text-2xl">👤</div>}
                      </div>
                      <div>
                        <p className="font-sans text-xs text-gray-500 mb-2">Foto Mempelai Pria</p>
                        <input ref={groomPhotoRef} type="file" accept="image/*" className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleUploadCouplePhoto("groom", f);
                            // Reset value agar file yang sama bisa dipilih ulang
                            e.target.value = "";
                          }} />
                        <button onClick={() => groomPhotoRef.current?.click()} disabled={uploadingPhoto === "groom"}
                          className="flex items-center gap-2 px-3 py-1.5 font-sans text-xs font-semibold rounded-full disabled:opacity-60"
                          style={{ background: "rgba(74,144,217,0.1)", color: "#1A3A5C", border: "1px solid rgba(74,144,217,0.3)" }}>
                          {uploadingPhoto === "groom" ? <FaSpinner className="animate-spin" /> : <FaUpload />}
                          {uploadingPhoto === "groom" ? "Mengupload..." : "Upload Foto"}
                        </button>
                      </div>
                    </div>

                    {/* Foto Slideshow Mempelai Pria */}
                    <div className="mt-4">
                      <p className="font-sans text-xs text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <FaImages className="text-blue-400" /> Foto Slideshow ({groomPhotos.length} foto)
                      </p>
                      {/* Grid preview foto yang sudah upload */}
                      {groomPhotos.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 mb-3">
                          {groomPhotos.map((url, i) => (
                            <div key={i} className="relative group rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                              <img src={url} alt={`Foto ${i + 1}`} className="w-full h-full object-cover" />
                              {/* Overlay tombol aksi */}
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200" />
                              {/* Hapus */}
                              <button
                                onClick={() => handleDeletePhoto("groom", url)}
                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                                title="Hapus foto"
                              >
                                <FaTimes className="text-xs" />
                              </button>
                              {/* Nomor urut */}
                              <span className="absolute top-1 left-1 bg-black/50 text-white text-xs px-1.5 py-0.5 rounded font-sans font-semibold">{i + 1}</span>
                              {/* Tombol reorder — muncul saat hover */}
                              <div className="absolute bottom-1 inset-x-0 flex justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <button
                                  onClick={() => reorderPhoto("groom", i, "left")}
                                  disabled={i === 0}
                                  className="bg-white/90 text-gray-700 rounded-full p-1 disabled:opacity-30 hover:bg-white transition-colors"
                                  title="Geser ke kiri"
                                >
                                  <FaArrowLeft className="text-xs" />
                                </button>
                                <button
                                  onClick={() => reorderPhoto("groom", i, "right")}
                                  disabled={i === groomPhotos.length - 1}
                                  className="bg-white/90 text-gray-700 rounded-full p-1 disabled:opacity-30 hover:bg-white transition-colors"
                                  title="Geser ke kanan"
                                >
                                  <FaArrowRight className="text-xs" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {/* Tombol upload multiple */}
                      <label className="flex items-center gap-2 px-3 py-2 font-sans text-xs font-semibold rounded-xl cursor-pointer transition-all" style={{ background: "rgba(74,144,217,0.08)", border: "1.5px dashed rgba(74,144,217,0.4)", color: "#1A3A5C" }}>
                        {uploadingPhotos === "groom" ? <FaSpinner className="animate-spin" /> : <FaUpload />}
                        {uploadingPhotos === "groom" ? "Mengupload..." : "Tambah Foto (bisa pilih banyak)"}
                        <input type="file" accept="image/*" multiple className="hidden"
                          disabled={uploadingPhotos !== null}
                          onChange={(e) => e.target.files && handleMultiPhotoUpload(e.target.files, "groom")} />
                      </label>
                      <p className="font-sans text-xs text-gray-400 mt-1">Hover foto untuk reorder (← →) atau hapus. Foto pertama tampil duluan di slideshow.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { key: "groom_nickname", label: "Nama Panggilan" },
                        { key: "groom_fullname",  label: "Nama Lengkap" },
                        { key: "groom_father",    label: "Nama Ayah" },
                        { key: "groom_mother",    label: "Nama Ibu" },
                        { key: "groom_tribe",     label: "Suku" },
                        { key: "groom_child_order", label: "Anak (mis. Putra pertama, Putra kedua)" },
                      ].map(({ key, label }) => (
                        <div key={key}>
                          <label className="block font-sans text-xs text-gray-500 mb-1 uppercase tracking-wider">{label}</label>
                          <input type="text" value={settingsForm[key as keyof SettingsForm]}
                            onChange={(e) => setSettingsForm((p) => ({ ...p, [key]: e.target.value }))}
                            className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none focus:border-blue-400"
                            style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                        </div>
                      ))}
                      <div className="flex items-center gap-3 col-span-full">
                        <input type="checkbox" id="groom_deceased"
                          checked={settingsForm.groom_mother_deceased === "1"}
                          onChange={(e) => setSettingsForm((p) => ({ ...p, groom_mother_deceased: e.target.checked ? "1" : "0" }))}
                          className="w-4 h-4 accent-blue-600" />
                        <label htmlFor="groom_deceased" className="font-sans text-sm text-gray-600">Ibu sudah almarhum/ah</label>
                      </div>
                    </div>

                    {/* Sosial Media Mempelai Pria */}
                    <div className="mt-5 p-4 rounded-xl" style={{ background: "rgba(74,144,217,0.04)", border: "1px solid rgba(74,144,217,0.12)" }}>
                      <div className="flex items-center justify-between mb-3">
                        <p className="font-sans text-xs text-gray-500 uppercase tracking-wider">Sosial Media</p>
                        <button
                          type="button"
                          onClick={() => setSettingsForm((p) => ({ ...p, show_groom_socmed: p.show_groom_socmed === "1" ? "0" : "1" }))}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-sans text-xs font-semibold transition-all border ${settingsForm.show_groom_socmed === "1" ? "bg-blue-100 text-blue-700 border-blue-300" : "bg-gray-100 text-gray-500 border-gray-200"}`}
                        >
                          {settingsForm.show_groom_socmed === "1" ? <FaEye /> : <FaEyeSlash />}
                          {settingsForm.show_groom_socmed === "1" ? "Tampil" : "Disembunyikan"}
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          { key: "groom_ig",     label: "Instagram",   icon: <FaInstagram className="text-pink-500" />,  placeholder: "@username" },
                          { key: "groom_fb",     label: "Facebook",    icon: <FaFacebook className="text-blue-600" />,   placeholder: "username atau URL" },
                          { key: "groom_x",      label: "X (Twitter)", icon: <FaXTwitter className="text-gray-800" />,  placeholder: "@username" },
                          { key: "groom_tiktok", label: "TikTok",      icon: <FaTiktok className="text-gray-800" />,     placeholder: "@username" },
                        ].map(({ key, label, icon, placeholder }) => (
                          <div key={key}>
                            <label className="flex items-center gap-1.5 font-sans text-xs text-gray-500 mb-1">
                              {icon} {label}
                            </label>
                            <input type="text" value={settingsForm[key as keyof SettingsForm]}
                              onChange={(e) => setSettingsForm((p) => ({ ...p, [key]: e.target.value }))}
                              placeholder={placeholder}
                              className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none focus:border-blue-400"
                              style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.section>

                  {/* ── Background Section Mempelai ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-2" style={{ color: "#1A3A5C" }}>🖼️ Background Section Mempelai</h3>
                    <p className="font-sans text-xs text-gray-400 mb-5">Gambar background tipis di belakang profil mempelai. Disarankan gambar ilustrasi atau bertekstur ringan.</p>
                    <div className="flex items-center gap-4">
                      {/* Preview */}
                      <div
                        className="relative w-28 h-16 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center"
                        style={{ background: "rgba(74,144,217,0.06)", border: "1.5px dashed rgba(74,144,217,0.35)" }}
                      >
                        {settingsForm.profile_bg_url ? (
                          <Image src={settingsForm.profile_bg_url} alt="Background" fill className="object-cover" sizes="112px" />
                        ) : (
                          <span className="font-sans text-xs text-blue-300 text-center px-2">Belum ada gambar</span>
                        )}
                      </div>
                      {/* Tombol upload & hapus */}
                      <div className="flex flex-col gap-2">
                        <input
                          ref={bgPhotoRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            setUploadingBg(true);
                            try {
                              const form = new FormData();
                              form.append("file", f);
                              const res = await fetch("/api/settings/upload-bg", { method: "POST", body: form });
                              const d   = await res.json();
                              if (res.ok && d.url) {
                                setSettingsForm((p) => ({ ...p, profile_bg_url: d.url }));
                                setSettingsMsg({ type: "ok", text: "✓ Background berhasil diupload!" });
                                setTimeout(() => setSettingsMsg(null), 3000);
                              } else {
                                setSettingsMsg({ type: "err", text: d.error ?? "Upload gagal." });
                              }
                            } catch {
                              setSettingsMsg({ type: "err", text: "Upload gagal. Coba lagi." });
                            } finally {
                              setUploadingBg(false);
                              if (bgPhotoRef.current) bgPhotoRef.current.value = "";
                            }
                          }}
                        />
                        <button
                          onClick={() => bgPhotoRef.current?.click()}
                          disabled={uploadingBg}
                          className="flex items-center gap-2 px-3 py-1.5 font-sans text-xs font-semibold rounded-full disabled:opacity-60"
                          style={{ background: "rgba(74,144,217,0.1)", color: "#1A3A5C", border: "1px solid rgba(74,144,217,0.3)" }}
                        >
                          {uploadingBg ? <FaSpinner className="animate-spin" /> : <FaUpload />}
                          {uploadingBg ? "Mengupload..." : "Upload Gambar"}
                        </button>
                        {settingsForm.profile_bg_url && (
                          <button
                            onClick={() => setSettingsForm((p) => ({ ...p, profile_bg_url: "" }))}
                            className="flex items-center gap-2 px-3 py-1.5 font-sans text-xs font-semibold rounded-full"
                            style={{ background: "rgba(220,38,38,0.06)", color: "#dc2626", border: "1px solid rgba(220,38,38,0.2)" }}
                          >
                            <FaTrash /> Hapus
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.section>

                  {/* ── Tanggal & Waktu ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-5" style={{ color: "#1A3A5C" }}>📅 Tanggal & Waktu</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { key: "wedding_day",      label: "Hari (mis. Jum'at)" },
                        { key: "wedding_date",     label: "Tanggal Tampilan" },
                        { key: "wedding_date_iso", label: "Tanggal ISO Countdown (YYYY-MM-DD)" },
                        { key: "akad_time",        label: "Jam Akad Nikah" },
                        { key: "resepsi_time",     label: "Jam Resepsi" },
                      ].map(({ key, label }) => (
                        <div key={key}>
                          <label className="block font-sans text-xs text-gray-500 mb-1 uppercase tracking-wider">{label}</label>
                          <input type="text" value={settingsForm[key as keyof SettingsForm]}
                            onChange={(e) => setSettingsForm((p) => ({ ...p, [key]: e.target.value }))}
                            className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none focus:border-blue-400"
                            style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                        </div>
                      ))}
                    </div>

                    {/* ── Toggle: Venue Akad & Resepsi ── */}
                    <div className="mt-5 pt-5" style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}>
                      <p className="font-sans text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Tampilan Section Detail Acara
                      </p>
                      <p className="font-sans text-xs text-gray-400 mb-3">
                        Tentukan apakah akad & resepsi diadakan di lokasi yang sama. Jika sama, ditampilkan sebagai 1 card gabungan; jika berbeda, ditampilkan sebagai 2 card berdampingan.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Opsi: Venue Berbeda (2 card) */}
                        <button
                          type="button"
                          onClick={() => setSettingsForm((p) => ({ ...p, same_venue: "0" }))}
                          className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                            settingsForm.same_venue !== "1"
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 bg-gray-50 hover:border-gray-300"
                          }`}
                        >
                          {/* Mini preview — 2 card berdampingan */}
                          <div className="flex-shrink-0 flex gap-1 mt-0.5">
                            <div className="w-9 h-12 rounded-lg border-2" style={{ borderColor: settingsForm.same_venue !== "1" ? "#3b82f6" : "#d1d5db", background: settingsForm.same_venue !== "1" ? "rgba(59,130,246,0.08)" : "rgba(0,0,0,0.04)" }}>
                              <div className="p-1 space-y-1">
                                <div className="h-1.5 rounded-full w-4/5 mx-auto" style={{ background: settingsForm.same_venue !== "1" ? "rgba(59,130,246,0.4)" : "rgba(0,0,0,0.12)" }} />
                                <div className="h-1 rounded-full w-3/5 mx-auto" style={{ background: settingsForm.same_venue !== "1" ? "rgba(59,130,246,0.25)" : "rgba(0,0,0,0.08)" }} />
                                <div className="h-1 rounded-full w-2/5 mx-auto" style={{ background: settingsForm.same_venue !== "1" ? "rgba(59,130,246,0.25)" : "rgba(0,0,0,0.08)" }} />
                              </div>
                            </div>
                            <div className="w-9 h-12 rounded-lg border-2" style={{ borderColor: settingsForm.same_venue !== "1" ? "#3b82f6" : "#d1d5db", background: settingsForm.same_venue !== "1" ? "rgba(59,130,246,0.08)" : "rgba(0,0,0,0.04)" }}>
                              <div className="p-1 space-y-1">
                                <div className="h-1.5 rounded-full w-4/5 mx-auto" style={{ background: settingsForm.same_venue !== "1" ? "rgba(59,130,246,0.4)" : "rgba(0,0,0,0.12)" }} />
                                <div className="h-1 rounded-full w-3/5 mx-auto" style={{ background: settingsForm.same_venue !== "1" ? "rgba(59,130,246,0.25)" : "rgba(0,0,0,0.08)" }} />
                                <div className="h-1 rounded-full w-2/5 mx-auto" style={{ background: settingsForm.same_venue !== "1" ? "rgba(59,130,246,0.25)" : "rgba(0,0,0,0.08)" }} />
                              </div>
                            </div>
                          </div>
                          <div>
                            <p className={`font-sans text-sm font-semibold ${settingsForm.same_venue !== "1" ? "text-blue-700" : "text-gray-600"}`}>
                              Venue Berbeda
                            </p>
                            <p className="font-sans text-xs text-gray-400 mt-0.5 leading-snug">
                              2 card berdampingan — akad & resepsi di lokasi berbeda
                            </p>
                            {settingsForm.same_venue !== "1" && (
                              <span className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-sans font-semibold">
                                ✓ Aktif
                              </span>
                            )}
                          </div>
                        </button>

                        {/* Opsi: Venue Sama (1 card gabungan) */}
                        <button
                          type="button"
                          onClick={() => setSettingsForm((p) => ({ ...p, same_venue: "1" }))}
                          className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                            settingsForm.same_venue === "1"
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 bg-gray-50 hover:border-gray-300"
                          }`}
                        >
                          {/* Mini preview — 1 card lebar */}
                          <div className="flex-shrink-0 mt-0.5">
                            <div className="w-20 h-12 rounded-lg border-2" style={{ borderColor: settingsForm.same_venue === "1" ? "#3b82f6" : "#d1d5db", background: settingsForm.same_venue === "1" ? "rgba(59,130,246,0.08)" : "rgba(0,0,0,0.04)" }}>
                              <div className="p-1.5 space-y-1">
                                <div className="h-1.5 rounded-full w-3/5 mx-auto" style={{ background: settingsForm.same_venue === "1" ? "rgba(59,130,246,0.4)" : "rgba(0,0,0,0.12)" }} />
                                <div className="h-1 rounded-full w-4/5 mx-auto" style={{ background: settingsForm.same_venue === "1" ? "rgba(59,130,246,0.2)" : "rgba(0,0,0,0.08)" }} />
                                <div className="h-1 rounded-full w-3/5 mx-auto" style={{ background: settingsForm.same_venue === "1" ? "rgba(59,130,246,0.2)" : "rgba(0,0,0,0.08)" }} />
                              </div>
                            </div>
                          </div>
                          <div>
                            <p className={`font-sans text-sm font-semibold ${settingsForm.same_venue === "1" ? "text-blue-700" : "text-gray-600"}`}>
                              Venue Sama
                            </p>
                            <p className="font-sans text-xs text-gray-400 mt-0.5 leading-snug">
                              1 card gabungan — akad & resepsi di lokasi yang sama
                            </p>
                            {settingsForm.same_venue === "1" && (
                              <span className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-sans font-semibold">
                                ✓ Aktif
                              </span>
                            )}
                          </div>
                        </button>
                      </div>
                    </div>
                  </motion.section>

                  {/* ── Lokasi Akad ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-5" style={{ color: "#1A3A5C" }}>🕌 Lokasi Akad Nikah</h3>
                    <div className="space-y-4">
                      {[
                        { key: "akad_venue",    label: "Nama Venue",      textarea: false },
                        { key: "akad_address",  label: "Alamat Lengkap",  textarea: true  },
                        { key: "akad_maps_url", label: "Link Google Maps (tombol Lihat Lokasi)", textarea: false },
                      ].map(({ key, label, textarea }) => (
                        <div key={key}>
                          <label className="block font-sans text-xs text-gray-500 mb-1 uppercase tracking-wider">{label}</label>
                          {textarea ? (
                            <textarea value={settingsForm[key as keyof SettingsForm]}
                              onChange={(e) => setSettingsForm((p) => ({ ...p, [key]: e.target.value }))}
                              rows={2} className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none resize-none"
                              style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                          ) : (
                            <input type="text" value={settingsForm[key as keyof SettingsForm]}
                              onChange={(e) => setSettingsForm((p) => ({ ...p, [key]: e.target.value }))}
                              className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none"
                              style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                          )}
                        </div>
                      ))}
                      {/* Embed URL — input terpisah dengan petunjuk */}
                      <div>
                        <label className="block font-sans text-xs text-gray-500 mb-1 uppercase tracking-wider">
                          URL Embed Mini Map
                        </label>
                        <p className="font-sans text-xs text-gray-400 mb-2">
                          Buka Google Maps → cari lokasi → klik <strong>Share</strong> → tab <strong>Embed a map</strong> → copy src URL dari iframe (mulai dari <code className="bg-gray-100 px-1 rounded">https://www.google.com/maps/embed?pb=...</code>)
                        </p>
                        <input type="text"
                          value={settingsForm.akad_embed_url}
                          onChange={(e) => setSettingsForm((p) => ({ ...p, akad_embed_url: e.target.value }))}
                          placeholder="https://www.google.com/maps/embed?pb=..."
                          className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none focus:border-blue-400"
                          style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                        {settingsForm.akad_embed_url && (
                          <div className="mt-2 rounded-xl overflow-hidden" style={{ height: 120, border: "1px solid rgba(74,144,217,0.25)" }}>
                            <iframe src={settingsForm.akad_embed_url} width="100%" height="120"
                              style={{ border: 0, display: "block" }} loading="lazy" title="Preview mini map akad" />
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.section>

                  {/* ── Lokasi Resepsi ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-5" style={{ color: "#1A3A5C" }}>🏛️ Lokasi Resepsi</h3>
                    <div className="space-y-4">
                      {[
                        { key: "resepsi_venue",    label: "Nama Venue",      textarea: false },
                        { key: "resepsi_address",  label: "Alamat Lengkap",  textarea: true  },
                        { key: "resepsi_maps_url", label: "Link Google Maps (tombol Lihat Lokasi)", textarea: false },
                      ].map(({ key, label, textarea }) => (
                        <div key={key}>
                          <label className="block font-sans text-xs text-gray-500 mb-1 uppercase tracking-wider">{label}</label>
                          {textarea ? (
                            <textarea value={settingsForm[key as keyof SettingsForm]}
                              onChange={(e) => setSettingsForm((p) => ({ ...p, [key]: e.target.value }))}
                              rows={2} className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none resize-none"
                              style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                          ) : (
                            <input type="text" value={settingsForm[key as keyof SettingsForm]}
                              onChange={(e) => setSettingsForm((p) => ({ ...p, [key]: e.target.value }))}
                              className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none"
                              style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                          )}
                        </div>
                      ))}
                      {/* Embed URL */}
                      <div>
                        <label className="block font-sans text-xs text-gray-500 mb-1 uppercase tracking-wider">
                          URL Embed Mini Map
                        </label>
                        <p className="font-sans text-xs text-gray-400 mb-2">
                          Buka Google Maps → cari lokasi → klik <strong>Share</strong> → tab <strong>Embed a map</strong> → copy src URL dari iframe (mulai dari <code className="bg-gray-100 px-1 rounded">https://www.google.com/maps/embed?pb=...</code>)
                        </p>
                        <input type="text"
                          value={settingsForm.resepsi_embed_url}
                          onChange={(e) => setSettingsForm((p) => ({ ...p, resepsi_embed_url: e.target.value }))}
                          placeholder="https://www.google.com/maps/embed?pb=..."
                          className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none focus:border-blue-400"
                          style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                        {settingsForm.resepsi_embed_url && (
                          <div className="mt-2 rounded-xl overflow-hidden" style={{ height: 120, border: "1px solid rgba(74,144,217,0.25)" }}>
                            <iframe src={settingsForm.resepsi_embed_url} width="100%" height="120"
                              style={{ border: 0, display: "block" }} loading="lazy" title="Preview mini map resepsi" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Redaksi subtitle Detail Acara */}
                    <div className="mt-5 pt-5" style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}>
                      <label className="block font-sans text-xs text-gray-500 uppercase tracking-wider mb-2">
                        Redaksi Undangan (bawah judul Detail Acara)
                      </label>
                      <textarea
                        value={settingsForm.event_subtitle}
                        onChange={(e) => setSettingsForm((p) => ({ ...p, event_subtitle: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none resize-none"
                        style={{ borderColor: "rgba(0,0,0,0.15)" }}
                      />
                      <p className="font-sans text-xs text-gray-400 mt-1">{settingsForm.event_subtitle.length}/400 karakter</p>
                    </div>
                  </motion.section>

                  {/* ── Kisah Pertemuan ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-heading font-semibold text-base" style={{ color: "#1A3A5C" }}>💙 Kisah Pertemuan</h3>
                      <button onClick={addStoryItem}
                        className="flex items-center gap-1 px-3 py-1.5 font-sans text-xs font-semibold rounded-full"
                        style={{ background: "rgba(74,144,217,0.1)", color: "#1A3A5C", border: "1px solid rgba(74,144,217,0.3)" }}>
                        <FaPlus /> Tambah Momen
                      </button>
                    </div>
                    <div className="space-y-4">
                      {loveStory.map((item, idx) => (
                        <div key={idx} className="p-4 rounded-xl relative"
                          style={{ background: "rgba(74,144,217,0.04)", border: "1px solid rgba(74,144,217,0.15)" }}>
                          <button onClick={() => removeStoryItem(idx)}
                            className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1">
                            <FaTimes className="text-sm" />
                          </button>
                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div>
                              <label className="block font-sans text-xs text-gray-500 mb-1">Tahun</label>
                              <input type="text" value={item.year}
                                onChange={(e) => updateStoryItem(idx, "year", e.target.value)}
                                placeholder="2024"
                                className="w-full px-3 py-1.5 font-sans text-sm border rounded-lg focus:outline-none"
                                style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                            </div>
                            <div>
                              <label className="block font-sans text-xs text-gray-500 mb-1">Ikon (emoji)</label>
                              <input type="text" value={item.icon}
                                onChange={(e) => updateStoryItem(idx, "icon", e.target.value)}
                                placeholder="💙"
                                className="w-full px-3 py-1.5 font-sans text-sm border rounded-lg focus:outline-none"
                                style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                            </div>
                          </div>
                          <div className="mb-3">
                            <label className="block font-sans text-xs text-gray-500 mb-1">Judul</label>
                            <input type="text" value={item.title}
                              onChange={(e) => updateStoryItem(idx, "title", e.target.value)}
                              placeholder="Awal Pertemuan"
                              className="w-full px-3 py-1.5 font-sans text-sm border rounded-lg focus:outline-none"
                              style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                          </div>
                          <div>
                            <label className="block font-sans text-xs text-gray-500 mb-1">Cerita</label>
                            <textarea value={item.text}
                              onChange={(e) => updateStoryItem(idx, "text", e.target.value)}
                              rows={3} placeholder="Ceritakan momen ini..."
                              className="w-full px-3 py-1.5 font-sans text-sm border rounded-lg focus:outline-none resize-none"
                              style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                          </div>
                        </div>
                      ))}
                      {loveStory.length === 0 && (
                        <p className="font-sans text-sm text-gray-400 text-center py-4">
                          Belum ada momen. Klik "Tambah Momen" untuk memulai.
                        </p>
                      )}
                    </div>
                  </motion.section>

                  {/* ── Visibilitas Section ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-2 flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                      <FaEye className="text-blue-500" /> Tampilkan / Sembunyikan Section
                    </h3>
                    <p className="font-sans text-xs text-gray-400 mb-5">
                      Aktifkan atau nonaktifkan section yang tampil di halaman undangan.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {([
                        { key: "show_section_ayat",      label: "Ayat Suci",      desc: "Basmalah & QS Ar-Rum: 21",         emoji: "📖" },
                        { key: "show_section_map",       label: "Peta Lokasi",    desc: "Google Maps embed acara",           emoji: "🗺️" },
                        { key: "show_section_kisah",     label: "Kisah Cinta",    desc: "Timeline perjalanan cinta",         emoji: "💙" },
                        { key: "show_section_galeri",    label: "Galeri Foto",    desc: "Album foto pre-wedding",            emoji: "📷" },
                        { key: "show_section_doa",       label: "Doa Mempelai",   desc: "Doa & harapan pernikahan",          emoji: "🤲" },
                        { key: "show_section_gift",      label: "Wedding Gift",   desc: "Rekening & alamat hadiah",          emoji: "🎁" },
                        { key: "show_section_rsvp",      label: "RSVP & Ucapan",  desc: "Konfirmasi kehadiran & doa",        emoji: "💌" },
                        { key: "show_section_countdown", label: "Hitung Mundur",  desc: "Countdown menuju hari pernikahan",  emoji: "⏳" },
                        { key: "show_section_adab",      label: "Adab Walimah",   desc: "Tata cara menghadiri walimah",      emoji: "☪" },
                      ] as const).map(({ key, label, desc, emoji }) => {
                        const isOn = settingsForm[key] !== "0";
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setSettingsForm((p) => ({ ...p, [key]: isOn ? "0" : "1" }))}
                            className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                              isOn
                                ? "border-blue-400 bg-blue-50"
                                : "border-gray-200 bg-gray-50 opacity-60"
                            }`}
                          >
                            {/* Toggle pill */}
                            <div className={`flex-shrink-0 w-11 h-6 rounded-full relative transition-colors duration-200 ${isOn ? "bg-blue-500" : "bg-gray-300"}`}>
                              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${isOn ? "translate-x-5" : "translate-x-0.5"}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`font-sans text-sm font-semibold flex items-center gap-1.5 ${isOn ? "text-gray-800" : "text-gray-400"}`}>
                                <span>{emoji}</span> {label}
                              </p>
                              <p className="font-sans text-xs text-gray-400 truncate">{desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.section>

                  {/* ── Wedding Gift ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-heading font-semibold text-base flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                        <FaGift className="text-blue-500" /> Wedding Gift
                      </h3>
                    </div>

                    {/* Toggle tampilkan/sembunyikan */}
                    <div className="flex flex-col gap-3 mb-5 p-4 rounded-xl" style={{ background: "rgba(74,144,217,0.04)", border: "1px solid rgba(74,144,217,0.12)" }}>
                      <p className="font-sans text-xs text-gray-500 uppercase tracking-wider mb-1">Tampilkan di undangan</p>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSettingsForm((p) => ({ ...p, gift_show_bank: p.gift_show_bank === "1" ? "0" : "1" }))}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-sans text-xs font-semibold transition-all ${settingsForm.gift_show_bank === "1" ? "bg-blue-100 text-blue-700 border-blue-300" : "bg-gray-100 text-gray-500 border-gray-200"} border`}
                        >
                          {settingsForm.gift_show_bank === "1" ? <FaEye /> : <FaEyeSlash />}
                          Rekening Bank
                        </button>
                        <button
                          type="button"
                          onClick={() => setSettingsForm((p) => ({ ...p, gift_show_address: p.gift_show_address === "1" ? "0" : "1" }))}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-sans text-xs font-semibold transition-all ${settingsForm.gift_show_address === "1" ? "bg-blue-100 text-blue-700 border-blue-300" : "bg-gray-100 text-gray-500 border-gray-200"} border`}
                        >
                          {settingsForm.gift_show_address === "1" ? <FaEye /> : <FaEyeSlash />}
                          Alamat Hadiah
                        </button>
                      </div>
                      {/* Toggle collapse */}
                      <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "rgba(74,144,217,0.15)" }}>
                        <div>
                          <p className="font-sans text-xs font-semibold text-gray-700">Mode Tampil Info Hadiah</p>
                          <p className="font-sans text-xs text-gray-400 mt-0.5">
                            {settingsForm.gift_collapse === "1"
                              ? "Tamu harus klik tombol untuk melihat detail"
                              : "Detail langsung tampil tanpa perlu diklik"}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSettingsForm((p) => ({ ...p, gift_collapse: p.gift_collapse === "1" ? "0" : "1" }))}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-sans text-xs font-semibold transition-all border ${
                            settingsForm.gift_collapse === "1"
                              ? "bg-amber-50 text-amber-700 border-amber-300"
                              : "bg-green-50 text-green-700 border-green-300"
                          }`}
                        >
                          {settingsForm.gift_collapse === "1" ? "🔒 Collapse" : "👁 Langsung Tampil"}
                        </button>
                      </div>

                      {/* Redaksi subtitle Gift */}
                      <div className="pt-3" style={{ borderTop: "1px solid rgba(74,144,217,0.15)" }}>
                        <label className="block font-sans text-xs text-gray-500 uppercase tracking-wider mb-2">
                          Redaksi Undangan (bawah judul Hadiah Pernikahan)
                        </label>
                        <textarea
                          value={settingsForm.gift_subtitle}
                          onChange={(e) => setSettingsForm((p) => ({ ...p, gift_subtitle: e.target.value }))}
                          rows={3}
                          className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none resize-none"
                          style={{ borderColor: "rgba(0,0,0,0.15)" }}
                        />
                        <p className="font-sans text-xs text-gray-400 mt-1">{settingsForm.gift_subtitle.length}/400 karakter</p>
                      </div>
                    </div>

                    {/* Daftar Rekening Bank */}
                    {settingsForm.gift_show_bank === "1" && (
                      <div className="mb-5">
                        <div className="flex items-center justify-between mb-3">
                          <p className="font-sans text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                            <FaUniversity className="text-blue-400" /> Rekening Bank
                          </p>
                          <button onClick={addBankAccount}
                            className="flex items-center gap-1 px-3 py-1.5 font-sans text-xs font-semibold rounded-full"
                            style={{ background: "rgba(74,144,217,0.1)", color: "#1A3A5C", border: "1px solid rgba(74,144,217,0.3)" }}>
                            <FaPlus /> Tambah Rekening
                          </button>
                        </div>
                        <div className="space-y-3">
                          {bankAccounts.map((acc, idx) => (
                            <div key={acc.id} className="p-4 rounded-xl relative"
                              style={{ background: "rgba(74,144,217,0.04)", border: "1px solid rgba(74,144,217,0.15)" }}>
                              <button onClick={() => removeBankAccount(idx)}
                                className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1">
                                <FaTimes className="text-sm" />
                              </button>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="block font-sans text-xs text-gray-500 mb-1">Nama Bank</label>
                                  <input type="text" value={acc.bank}
                                    onChange={(e) => updateBankAccount(idx, "bank", e.target.value)}
                                    placeholder="Bank BCA"
                                    className="w-full px-3 py-1.5 font-sans text-sm border rounded-lg focus:outline-none"
                                    style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                                </div>
                                <div>
                                  <label className="block font-sans text-xs text-gray-500 mb-1">Nomor Rekening</label>
                                  <input type="text" value={acc.number}
                                    onChange={(e) => updateBankAccount(idx, "number", e.target.value)}
                                    placeholder="1234567890"
                                    className="w-full px-3 py-1.5 font-sans text-sm border rounded-lg focus:outline-none"
                                    style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                                </div>
                                <div className="sm:col-span-2">
                                  <label className="block font-sans text-xs text-gray-500 mb-1">Atas Nama</label>
                                  <input type="text" value={acc.holder}
                                    onChange={(e) => updateBankAccount(idx, "holder", e.target.value)}
                                    placeholder="Nama pemilik rekening"
                                    className="w-full px-3 py-1.5 font-sans text-sm border rounded-lg focus:outline-none"
                                    style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                                </div>
                                {/* Pilih Logo Bank */}
                                <div className="sm:col-span-2">
                                  <label className="block font-sans text-xs text-gray-500 mb-1">Logo Bank</label>
                                  <div className="flex items-center gap-3">
                                    <select
                                      value={acc.logo_key ?? ""}
                                      onChange={(e) => updateBankAccount(idx, "logo_key", e.target.value)}
                                      className="flex-1 px-3 py-1.5 font-sans text-sm border rounded-lg focus:outline-none bg-white"
                                      style={{ borderColor: "rgba(0,0,0,0.15)" }}
                                    >
                                      {BANK_LOGO_OPTIONS.map((opt) => (
                                        <option key={opt.key} value={opt.key}>{opt.label}</option>
                                      ))}
                                    </select>
                                    {/* Preview logo */}
                                    {acc.logo_key ? (
                                      <img
                                        src={`/images/logo_${acc.logo_key}.png`}
                                        alt={`Logo ${acc.logo_key}`}
                                        className="h-8 w-auto object-contain rounded"
                                        style={{ maxWidth: 80 }}
                                      />
                                    ) : (
                                      <span className="font-sans text-xs text-gray-400 italic">tidak ada logo</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                          {bankAccounts.length === 0 && (
                            <p className="font-sans text-sm text-gray-400 text-center py-3">
                              Belum ada rekening. Klik "Tambah Rekening".
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Alamat Hadiah */}
                    {settingsForm.gift_show_address === "1" && (
                      <div className="space-y-3">
                        <p className="font-sans text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                          <FaMapMarkerAlt className="text-blue-400" /> Alamat Pengiriman Hadiah
                        </p>
                        <div>
                          <label className="block font-sans text-xs text-gray-500 mb-1">Nama Penerima</label>
                          <input type="text" value={settingsForm.gift_recipient}
                            onChange={(e) => setSettingsForm((p) => ({ ...p, gift_recipient: e.target.value }))}
                            placeholder="Bana & Mona"
                            className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none"
                            style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                        </div>
                        <div>
                          <label className="block font-sans text-xs text-gray-500 mb-1">Alamat Lengkap</label>
                          <textarea value={settingsForm.gift_address}
                            onChange={(e) => setSettingsForm((p) => ({ ...p, gift_address: e.target.value }))}
                            rows={3} placeholder="Jl. ..."
                            className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none resize-none"
                            style={{ borderColor: "rgba(0,0,0,0.15)" }} />
                        </div>
                      </div>
                    )}
                  </motion.section>

                  {/* ── Appreciation / Penutup ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-heading font-semibold text-base flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                        <span className="text-blue-500">❤</span> Penutup / Appreciation
                      </h3>
                    </div>

                    {/* Upload foto */}
                    <div className="mb-5">
                      <p className="font-sans text-xs text-gray-500 uppercase tracking-wider mb-3">Foto Penutup</p>
                      {settingsForm.appreciation_photo_url ? (
                        <div className="relative inline-block mb-3">
                          <img
                            src={settingsForm.appreciation_photo_url}
                            alt="Appreciation"
                            className="rounded-2xl object-cover"
                            style={{ width: 200, height: 200 }}
                          />
                          <button
                            type="button"
                            onClick={() => setSettingsForm((p) => ({ ...p, appreciation_photo_url: "" }))}
                            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center hover:bg-red-600"
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <div
                          className="w-full h-28 rounded-2xl flex flex-col items-center justify-center gap-2 mb-3 cursor-pointer"
                          style={{ background: "rgba(74,144,217,0.05)", border: "2px dashed rgba(74,144,217,0.3)" }}
                          onClick={() => appreciationPhotoRef.current?.click()}
                        >
                          <FaUpload className="text-blue-300 text-xl" />
                          <p className="font-sans text-xs text-gray-400">Klik untuk upload foto</p>
                        </div>
                      )}
                      <input
                        ref={appreciationPhotoRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          setSettingsMsg({ type: "ok", text: "Mengupload foto penutup..." });
                          try {
                            const form = new FormData();
                            form.append("file", f);
                            const res = await fetch("/api/settings/upload-appreciation", { method: "POST", body: form });
                            const d = await res.json();
                            if (res.ok && d.url) {
                              setSettingsForm((p) => ({ ...p, appreciation_photo_url: d.url }));
                              setSettingsMsg({ type: "ok", text: "✓ Foto penutup berhasil diupload!" });
                            } else {
                              setSettingsMsg({ type: "err", text: d.error ?? "Upload gagal." });
                            }
                          } catch {
                            setSettingsMsg({ type: "err", text: "Upload gagal. Coba lagi." });
                          }
                          setTimeout(() => setSettingsMsg(null), 3000);
                          e.target.value = "";
                        }}
                      />
                      {settingsForm.appreciation_photo_url && (
                        <button
                          type="button"
                          onClick={() => appreciationPhotoRef.current?.click()}
                          className="flex items-center gap-2 px-4 py-2 font-sans text-xs font-semibold rounded-full"
                          style={{ background: "rgba(74,144,217,0.1)", color: "#1A3A5C", border: "1px solid rgba(74,144,217,0.3)" }}
                        >
                          <FaUpload className="text-xs" /> Ganti Foto
                        </button>
                      )}
                    </div>

                    {/* Teks ucapan */}
                    <div>
                      <label className="block font-sans text-xs text-gray-500 uppercase tracking-wider mb-2">Teks Ucapan</label>
                      <textarea
                        value={settingsForm.appreciation_message}
                        onChange={(e) => setSettingsForm((p) => ({ ...p, appreciation_message: e.target.value }))}
                        rows={5}
                        placeholder="Atas kehadiran dan doa restu..."
                        className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none resize-none"
                        style={{ borderColor: "rgba(0,0,0,0.15)" }}
                      />
                      <p className="font-sans text-xs text-gray-400 mt-1">{settingsForm.appreciation_message.length}/1000 karakter</p>
                    </div>
                  </motion.section>

                  {/* ── Font & Tampilan ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-5 flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                      <FaFont className="text-blue-500" /> Font & Hashtag
                    </h3>
                    <p className="font-sans text-xs text-gray-500 mb-4">Pilih font script untuk nama &amp; judul di undangan. Klik untuk preview.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {FONT_OPTIONS.map((opt) => {
                        const isSelected = settingsForm.font_family === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setSettingsForm((p) => ({ ...p, font_family: opt.key }))}
                            className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${isSelected ? "border-blue-500 bg-blue-50" : "border-transparent bg-gray-50 hover:border-blue-200 hover:bg-blue-50/50"}`}
                          >
                            <p
                              className="text-2xl mb-1 leading-tight"
                              style={{
                                fontFamily: opt.key === "dancing-script"     ? "'Dancing Script', cursive"
                                          : opt.key === "great-vibes"        ? "'Great Vibes', cursive"
                                          : opt.key === "alex-brush"         ? "'Alex Brush', cursive"
                                          : opt.key === "parisienne"         ? "'Parisienne', cursive"
                                          : opt.key === "pinyon-script"      ? "'Pinyon Script', cursive"
                                          : opt.key === "cormorant-garamond" ? "'Cormorant Garamond', serif"
                                          : opt.key === "playfair-display"   ? "'Playfair Display', serif"
                                          : "'Lora', serif",
                                color: isSelected ? "#1A3A5C" : "#555",
                              }}
                            >
                              {opt.preview}
                            </p>
                            <p className="font-sans text-xs font-semibold" style={{ color: isSelected ? "#1A3A5C" : "#666" }}>{opt.label}</p>
                            <p className="font-sans text-xs text-gray-400 mt-0.5">{opt.desc}</p>
                            {isSelected && (
                              <span className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-sans font-semibold">
                                ✓ Aktif
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Hashtag Pernikahan */}
                    <div className="mt-6 pt-5" style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                      <label className="block font-sans text-xs text-gray-500 mb-1 uppercase tracking-wider">
                        Hashtag Pernikahan
                      </label>
                      <p className="font-sans text-xs text-gray-400 mb-2">
                        Ditampilkan di bagian bawah undangan. Contoh: #BanaMona
                      </p>
                      <input
                        type="text"
                        value={settingsForm.wedding_hashtag}
                        onChange={(e) => setSettingsForm((p) => ({ ...p, wedding_hashtag: e.target.value }))}
                        placeholder="#BanaMona"
                        maxLength={80}
                        className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none focus:border-blue-400"
                        style={{ borderColor: "rgba(0,0,0,0.15)" }}
                      />
                    </div>

                    {/* Credit Musik */}
                    <div className="mt-5">
                      <label className="block font-sans text-xs text-gray-500 mb-1 uppercase tracking-wider">
                        Credit Musik
                      </label>
                      <p className="font-sans text-xs text-gray-400 mb-2">
                        Ditampilkan kecil di bawah hashtag. Contoh: Speechless - Naomi Scott
                      </p>
                      <input
                        type="text"
                        value={settingsForm.music_credit}
                        onChange={(e) => setSettingsForm((p) => ({ ...p, music_credit: e.target.value }))}
                        placeholder="Speechless - Naomi Scott"
                        maxLength={120}
                        className="w-full px-3 py-2 font-sans text-sm border rounded-xl focus:outline-none focus:border-blue-400"
                        style={{ borderColor: "rgba(0,0,0,0.15)" }}
                      />
                    </div>
                  </motion.section>

                  {/* ── Tombol Simpan ── */}
                  <motion.div variants={itemVariants} className="flex justify-end pb-8">
                    <button onClick={handleSaveSettings} disabled={settingsSaving}
                      className="flex items-center gap-2 px-8 py-3 font-sans text-sm font-semibold rounded-full text-white disabled:opacity-60 transition-all"
                      style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-dark-light))", boxShadow: "0 4px 20px rgba(var(--rgb-primary),0.4)" }}>
                      {settingsSaving ? <FaSpinner className="animate-spin" /> : <FaSave />}
                      {settingsSaving ? "Menyimpan..." : "Simpan Semua Settings"}
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ══════════════════════════════════
              Tab: TEMA & TEMPLATE
              ══════════════════════════════════ */}
          {tab === "tema" && (
            <motion.div key="tema"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {settingsLoading ? (
                <div className="flex justify-center py-16">
                  <FaSpinner className="animate-spin text-blue-600 text-3xl" />
                </div>
              ) : (
                <motion.div
                  className="space-y-8 max-w-3xl"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                >
                  {/* ── PILIH TEMA WARNA ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-1 flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                      <FaPalette className="text-blue-500" /> Tema Warna
                    </h3>
                    <p className="font-sans text-xs text-gray-400 mb-5">
                      Pilih palet warna untuk seluruh tampilan undangan. Preview langsung aktif saat dipilih — klik Simpan untuk menyimpan pilihan.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {THEME_OPTIONS.map((theme) => {
                        const isActive = settingsForm.color_theme === theme.key;
                        return (
                          <button
                            key={theme.key}
                            type="button"
                            onClick={() => setSettingsForm((p) => ({ ...p, color_theme: theme.key }))}
                            className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                              isActive ? "border-blue-500 bg-blue-50" : "border-transparent bg-gray-50 hover:border-gray-300"
                            }`}
                          >
                            {/* Mini preview */}
                            <div className="flex items-center gap-2 mb-2.5">
                              {/* Swatch lingkaran */}
                              {theme.swatch.map((hex, i) => (
                                <span key={i} className="inline-block w-6 h-6 rounded-full border border-black/10 flex-shrink-0"
                                  style={{ background: hex }} />
                              ))}
                              {/* Bar preview gradient */}
                              <div className="flex-1 h-3 rounded-full ml-1 overflow-hidden border border-black/5">
                                <div className="w-full h-full" style={{ background: `linear-gradient(90deg, ${theme.swatch[0]}, ${theme.swatch[1]})` }} />
                              </div>
                            </div>
                            <p className="font-sans text-sm font-semibold" style={{ color: isActive ? "#1A3A5C" : "#444" }}>
                              {theme.label}
                            </p>
                            <p className="font-sans text-xs text-gray-400 mt-0.5">{theme.desc}</p>
                            {isActive && (
                              <span className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-sans font-semibold">
                                ✓ Aktif
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.section>

                  {/* ── ORNAMEN COVER ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-1 flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                      <FaMagic className="text-blue-500" /> Ornamen Cover
                    </h3>
                    <p className="font-sans text-xs text-gray-400 mb-5">
                      Gaya ornamen bunga di layar pembuka undangan.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {ORNAMENT_STYLE_OPTIONS.map((opt) => {
                        const isActive = settingsForm.ornament_style === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setSettingsForm((p) => ({ ...p, ornament_style: opt.key }))}
                            className={`flex flex-col items-center text-center p-4 rounded-xl border-2 transition-all duration-200 gap-2 ${
                              isActive ? "border-blue-500 bg-blue-50" : "border-transparent bg-gray-50 hover:border-gray-300"
                            }`}
                          >
                            {/* Mini preview — animasi SVG bunga */}
                            <div
                              className="w-14 h-14 rounded-xl flex items-center justify-center relative overflow-hidden"
                              style={{ background: isActive ? "rgba(74,144,217,0.12)" : "rgba(0,0,0,0.04)" }}
                            >
                              {/* Ornamen sudut kecil */}
                              {opt.showFlowerOrnament && (
                                <>
                                  <span className="absolute top-1 left-1 text-[10px]" style={{ color: "var(--color-primary, #4A90D9)", opacity: 0.7 }}>✿</span>
                                  <span className="absolute top-1 right-1 text-[10px]" style={{ color: "var(--color-primary, #4A90D9)", opacity: 0.7 }}>✿</span>
                                  <span className="absolute bottom-1 left-1 text-[10px]" style={{ color: "var(--color-primary, #4A90D9)", opacity: 0.7 }}>✿</span>
                                  <span className="absolute bottom-1 right-1 text-[10px]" style={{ color: "var(--color-primary, #4A90D9)", opacity: 0.7 }}>✿</span>
                                </>
                              )}
                              {/* Bunga berputar di tengah */}
                              {opt.showBloomingFlowers ? (
                                <motion.span
                                  className="text-2xl"
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                                >
                                  🌸
                                </motion.span>
                              ) : (
                                <span className="text-2xl opacity-70">{opt.preview}</span>
                              )}
                              {/* Jumlah bunga indikator */}
                              {opt.bloomingCount > 0 && (
                                <span className="absolute bottom-0.5 right-1 font-sans text-[9px] font-bold" style={{ color: "var(--color-primary, #4A90D9)" }}>
                                  ×{opt.bloomingCount}
                                </span>
                              )}
                            </div>
                            <p className="font-sans text-xs font-semibold" style={{ color: isActive ? "#1A3A5C" : "#555" }}>{opt.label}</p>
                            <p className="font-sans text-[10px] text-gray-400 leading-snug">{opt.desc}</p>
                            {isActive && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded-full font-sans font-semibold">
                                ✓ Aktif
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.section>

                  {/* ── ANIMASI KELOPAK ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-1 flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                      🌸 Animasi Kelopak Jatuh
                    </h3>
                    <p className="font-sans text-xs text-gray-400 mb-5">
                      Kelopak bunga melayang di latar undangan. Sesuaikan kepadatan sesuai selera.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {PETAL_INTENSITY_OPTIONS.map((opt) => {
                        const isActive = settingsForm.petal_intensity === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setSettingsForm((p) => ({ ...p, petal_intensity: opt.key }))}
                            className={`flex flex-col items-center text-center p-4 rounded-xl border-2 transition-all duration-200 gap-2 ${
                              isActive ? "border-blue-500 bg-blue-50" : "border-transparent bg-gray-50 hover:border-gray-300"
                            }`}
                          >
                            {/* Mini preview — animasi kelopak jatuh */}
                            <div
                              className="w-14 h-14 rounded-xl flex items-center justify-center relative overflow-hidden"
                              style={{ background: isActive ? "rgba(74,144,217,0.10)" : "rgba(0,0,0,0.04)" }}
                            >
                              {opt.count === 0 ? (
                                <span className="text-gray-300 text-2xl">✕</span>
                              ) : (
                                // Animasi kelopak mini
                                Array.from({ length: Math.min(opt.count, 5) }).map((_, i) => (
                                  <motion.span
                                    key={i}
                                    className="absolute text-xs select-none"
                                    style={{
                                      left: `${15 + i * 15}%`,
                                      color: "var(--color-primary-light, #7DB8E8)",
                                      fontSize: `${8 + (i % 3)}px`,
                                    }}
                                    initial={{ y: -8, opacity: 0, rotate: 0 }}
                                    animate={{
                                      y: ["-20%", "120%"],
                                      opacity: [0, 0.8, 0.8, 0],
                                      rotate: [0, 30 * (i % 2 === 0 ? 1 : -1)],
                                    }}
                                    transition={{
                                      duration: 1.8 + i * 0.3,
                                      repeat: Infinity,
                                      delay: i * 0.35,
                                      ease: "easeIn",
                                    }}
                                  >
                                    ❀
                                  </motion.span>
                                ))
                              )}
                            </div>
                            <p className="font-sans text-xs font-semibold" style={{ color: isActive ? "#1A3A5C" : "#555" }}>{opt.label}</p>
                            <p className="font-sans text-[10px] text-gray-400 leading-snug">{opt.desc}</p>
                            {isActive && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded-full font-sans font-semibold">
                                ✓ Aktif
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.section>

                  {/* ── ORNAMEN SECTION KONTEN ── */}
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <h3 className="font-heading font-semibold text-base mb-1 flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                      ✦ Ornamen Section Konten
                    </h3>
                    <p className="font-sans text-xs text-gray-400 mb-5">
                      Tambahan ornamen dekoratif di tiap section konten undangan.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {SECTION_ORNAMENT_OPTIONS.map((opt) => {
                        const isActive = settingsForm.section_ornament === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setSettingsForm((p) => ({ ...p, section_ornament: opt.key }))}
                            className={`flex flex-col items-center text-center p-5 rounded-xl border-2 transition-all duration-200 gap-3 ${
                              isActive ? "border-blue-500 bg-blue-50" : "border-transparent bg-gray-50 hover:border-gray-300"
                            }`}
                          >
                            {/* Mini preview — mockup section card */}
                            <div
                              className="w-full h-20 rounded-lg relative overflow-hidden"
                              style={{ background: isActive ? "rgba(74,144,217,0.08)" : "rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.06)" }}
                            >
                              {/* Simulasi teks judul */}
                              <div className="absolute inset-x-4 top-4">
                                <div className="h-2 rounded-full mb-1.5 mx-auto w-1/2" style={{ background: isActive ? "rgba(74,144,217,0.35)" : "rgba(0,0,0,0.1)" }} />
                                <div className="h-1.5 rounded-full mx-auto w-2/3" style={{ background: isActive ? "rgba(74,144,217,0.2)" : "rgba(0,0,0,0.06)" }} />
                                <div className="h-1.5 rounded-full mx-auto w-1/2 mt-1" style={{ background: isActive ? "rgba(74,144,217,0.2)" : "rgba(0,0,0,0.06)" }} />
                              </div>
                              {/* Ornamen sudut */}
                              {opt.showCornerFlowers && (
                                <>
                                  <span className="absolute top-1.5 left-2 text-xs" style={{ color: "var(--color-primary, #4A90D9)", opacity: 0.6 }}>✿</span>
                                  <span className="absolute top-1.5 right-2 text-xs" style={{ color: "var(--color-primary, #4A90D9)", opacity: 0.6 }}>✿</span>
                                  <span className="absolute bottom-1.5 left-2 text-xs" style={{ color: "var(--color-primary, #4A90D9)", opacity: 0.6 }}>✿</span>
                                  <span className="absolute bottom-1.5 right-2 text-xs" style={{ color: "var(--color-primary, #4A90D9)", opacity: 0.6 }}>✿</span>
                                </>
                              )}
                              {/* Divider bunga */}
                              {opt.showDividerFlowers && (
                                <div className="absolute bottom-2 inset-x-4 flex items-center justify-center gap-1">
                                  <div className="h-px flex-1" style={{ background: "rgba(74,144,217,0.25)" }} />
                                  <span className="text-[9px]" style={{ color: "var(--color-primary, #4A90D9)" }}>❧</span>
                                  <div className="h-px flex-1" style={{ background: "rgba(74,144,217,0.25)" }} />
                                </div>
                              )}
                              {/* Dot pattern */}
                              {opt.showDotPattern && (
                                <div
                                  className="absolute inset-0 opacity-20"
                                  style={{
                                    backgroundImage: "radial-gradient(circle, #4A90D9 1px, transparent 1px)",
                                    backgroundSize: "8px 8px",
                                  }}
                                />
                              )}
                            </div>
                            <div>
                              <p className="font-sans text-sm font-semibold" style={{ color: isActive ? "#1A3A5C" : "#555" }}>{opt.label}</p>
                              <p className="font-sans text-[10px] text-gray-400 mt-0.5 leading-snug">{opt.desc}</p>
                            </div>
                            {isActive && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded-full font-sans font-semibold">
                                ✓ Aktif
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.section>

                  {/* ── Tombol Simpan ── */}
                  <motion.div variants={itemVariants} className="flex justify-end pb-8">
                    <button onClick={handleSaveSettings} disabled={settingsSaving}
                      className="flex items-center gap-2 px-8 py-3 font-sans text-sm font-semibold rounded-full text-white disabled:opacity-60 transition-all"
                      style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-dark-light))", boxShadow: "0 4px 20px rgba(var(--rgb-primary),0.4)" }}>
                      {settingsSaving ? <FaSpinner className="animate-spin" /> : <FaSave />}
                      {settingsSaving ? "Menyimpan..." : "Simpan Settings Tema"}
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ══════════════════════════════════
              Tab: BLAST WA
              ══════════════════════════════════ */}
          {tab === "blast" && (
            <motion.div key="blast"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <motion.div
                className="space-y-6 max-w-3xl"
                variants={containerVariants}
                initial="initial"
                animate="animate"
              >

                {/* ── Header Info ── */}
                <motion.section variants={itemVariants} className="bg-gradient-to-r from-green-50 to-emerald-50 p-5 rounded-2xl flex items-start gap-4" style={{ border: "1px solid rgba(16,185,129,0.2)" }}>
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                    <FaWhatsapp className="text-green-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-green-800 mb-1">Blast Undangan WhatsApp</h3>
                    <p className="font-sans text-xs text-green-700 leading-relaxed">
                      Upload file Excel berisi daftar tamu (kolom <strong>Nama</strong> &amp; <strong>Nomor WA</strong>),
                      lalu kirim undangan personal ke setiap tamu via WhatsApp Web. Setiap pesan akan terbuka di tab baru.
                    </p>
                  </div>
                </motion.section>

                {/* ── Upload Excel ── */}
                <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                  <h3 className="font-heading font-semibold text-base mb-1 flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                    <FaFileExcel className="text-green-600" /> Upload Daftar Tamu (Excel)
                  </h3>
                  <p className="font-sans text-xs text-gray-400 mb-4">
                    Format: file <strong>.xlsx</strong> / <strong>.xls</strong> dengan kolom{" "}
                    <code className="bg-gray-100 px-1 rounded">Nama</code> dan{" "}
                    <code className="bg-gray-100 px-1 rounded">Nomor WA</code> di baris pertama.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <input ref={blastFileRef} type="file" accept=".xlsx,.xls" className="hidden" onChange={handleBlastExcelUpload} />
                    <button
                      onClick={() => blastFileRef.current?.click()}
                      className="flex items-center gap-2 px-4 py-2.5 font-sans text-sm font-semibold rounded-xl text-white transition-all"
                      style={{ background: "linear-gradient(135deg, #10b981, #059669)", boxShadow: "0 4px 14px rgba(16,185,129,0.35)" }}
                    >
                      <FaUpload /> Upload Excel
                    </button>
                    <button
                      onClick={handleDownloadTemplate}
                      className="flex items-center gap-2 px-4 py-2.5 font-sans text-sm font-semibold rounded-xl transition-all"
                      style={{ background: "rgba(16,185,129,0.08)", color: "#059669", border: "1px solid rgba(16,185,129,0.3)" }}
                    >
                      <FaDownload /> Download Template
                    </button>
                    {guestList.length > 0 && (
                      <button
                        onClick={handleExportExcel}
                        className="flex items-center gap-2 px-4 py-2.5 font-sans text-sm font-semibold rounded-xl transition-all"
                        style={{ background: "rgba(59,130,246,0.08)", color: "#2563eb", border: "1px solid rgba(59,130,246,0.3)" }}
                      >
                        <FaTable /> Export Status
                      </button>
                    )}
                  </div>
                  {blastMsg && (
                    <div className={`mt-4 flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-semibold ${
                      blastMsg.type === "ok"
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-red-50 text-red-600 border border-red-200"
                    }`}>
                      {blastMsg.type === "ok" ? <FaCheckCircle /> : <FaTimesCircle />}
                      <span>{blastMsg.text}</span>
                    </div>
                  )}
                </motion.section>

                {/* ── Template Pesan ── */}
                <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                  <h3 className="font-heading font-semibold text-base mb-1 flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                    <FaEnvelope className="text-blue-500" /> Template Pesan
                  </h3>
                  <p className="font-sans text-xs text-gray-400 mb-4">
                    Gunakan <code className="bg-gray-100 px-1 rounded">{"{nama}"}</code> untuk nama tamu
                    dan <code className="bg-gray-100 px-1 rounded">{"{url}"}</code> untuk link undangan personal
                    (sudah otomatis termasuk <code className="bg-gray-100 px-1 rounded">?to=nama</code>).
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="font-sans text-xs text-gray-500 mb-1 block">Base URL Undangan</label>
                      <input
                        type="text"
                        value={blastUrl}
                        onChange={(e) => setBlastUrl(e.target.value)}
                        placeholder="https://namadomain.com"
                        className="w-full px-3 py-2 font-sans text-sm rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-blue-400 transition"
                      />
                      <p className="font-sans text-[11px] text-gray-400 mt-1.5 flex items-center gap-1 flex-wrap">
                        <span className="text-blue-400">→</span>
                        URL per-tamu otomatis:{" "}
                        {blastUrl.trim() ? (
                          <code className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded text-[11px]">
                            {blastUrl.trim()}?to=<span className="text-green-600">Nama Tamu</span>
                          </code>
                        ) : (
                          <span className="text-amber-500 italic">isi Base URL dulu</span>
                        )}
                      </p>
                    </div>
                    <div>
                      <label className="font-sans text-xs text-gray-500 mb-1 block">Teks Pesan</label>
                      <textarea
                        value={blastTemplate}
                        onChange={(e) => setBlastTemplate(e.target.value)}
                        rows={7}
                        className="w-full px-3 py-2.5 font-sans text-sm rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-blue-400 transition resize-y"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="font-sans text-xs text-gray-500 whitespace-nowrap">Jeda antar pesan</label>
                      <input
                        type="number" min={1} max={60}
                        value={blastDelay}
                        onChange={(e) => setBlastDelay(Number(e.target.value))}
                        className="w-20 px-2 py-1.5 font-sans text-sm rounded-lg border border-gray-200 bg-gray-50 text-center focus:outline-none focus:border-blue-400"
                      />
                      <span className="font-sans text-xs text-gray-400">detik (supaya browser tidak spam-block)</span>
                    </div>
                  </div>
                </motion.section>

                {/* ── Preview & Kirim ── */}
                {guestList.length > 0 ? (
                  <motion.section variants={itemVariants} className="bg-white p-6 shadow-sm rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                      <h3 className="font-heading font-semibold text-base flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                        <FaUsers className="text-blue-400" /> Daftar Tamu ({guestList.length} orang)
                      </h3>
                      <div className="flex gap-2 flex-wrap">
                        <button
                          onClick={() => setGuestList((prev) => prev.map((g) => ({ ...g, status: "pending" as const })))}
                          className="flex items-center gap-1.5 px-3 py-1.5 font-sans text-xs font-semibold rounded-lg transition-all"
                          style={{ background: "rgba(251,191,36,0.12)", color: "#b45309", border: "1px solid rgba(251,191,36,0.4)" }}
                        >
                          <FaTimes className="text-[10px]" /> Reset Status
                        </button>
                        <button
                          onClick={() => setBlastLinksModal(true)}
                          className="flex items-center gap-1.5 px-3 py-1.5 font-sans text-xs font-semibold rounded-lg transition-all"
                          style={{ background: "rgba(99,102,241,0.1)", color: "#4f46e5", border: "1px solid rgba(99,102,241,0.35)" }}
                        >
                          <FaExternalLinkAlt className="text-[10px]" /> Export Link WA
                        </button>
                        <button
                          onClick={handleBlastSend}
                          disabled={blastSending || guestList.filter((g) => g.status !== "sent").length === 0}
                          className="flex items-center gap-2 px-5 py-2 font-sans text-sm font-semibold rounded-xl text-white disabled:opacity-50 transition-all"
                          style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 4px 14px rgba(37,211,102,0.35)" }}
                        >
                          {blastSending ? <FaSpinner className="animate-spin" /> : <FaMobileAlt />}
                          {blastSending
                            ? `Mengirim... ${blastProgress}%`
                            : `Kirim ${guestList.filter((g) => g.status !== "sent").length} Undangan`}
                        </button>
                      </div>
                    </div>

                    {/* Progress bar */}
                    {blastSending && (
                      <div className="mb-4">
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${blastProgress}%`, background: "linear-gradient(90deg, #25D366, #128C7E)" }}
                          />
                        </div>
                        <p className="font-sans text-xs text-gray-400 mt-1 text-right">{blastProgress}%</p>
                      </div>
                    )}

                    {/* Badge ringkasan status */}
                    <div className="flex gap-3 mb-4 flex-wrap">
                      {[
                        { label: "Pending",  count: guestList.filter((g) => g.status === "pending").length, cls: "bg-amber-100 text-amber-700" },
                        { label: "Terkirim", count: guestList.filter((g) => g.status === "sent").length,   cls: "bg-green-100 text-green-700" },
                        { label: "Error",    count: guestList.filter((g) => g.status === "error").length,  cls: "bg-red-100 text-red-600"    },
                      ].map((s) => (
                        <span key={s.label} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-sans text-xs font-semibold ${s.cls}`}>
                          {s.label}: {s.count}
                        </span>
                      ))}
                    </div>

                    {/* Tabel tamu */}
                    <div className="overflow-auto rounded-xl border" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
                      <table className="w-full text-sm font-sans">
                        <thead>
                          <tr className="text-xs text-gray-500 uppercase tracking-wide" style={{ background: "rgba(248,250,252,1)" }}>
                            <th className="text-center px-3 py-2.5 w-12">No</th>
                            <th className="text-left px-4 py-2.5">Nama</th>
                            <th className="text-left px-4 py-2.5">Nomor WA</th>
                            <th className="text-center px-3 py-2.5">Status</th>
                            <th className="text-center px-3 py-2.5">Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {guestList
                            .slice((blastPage - 1) * BLAST_PAGE_SIZE, blastPage * BLAST_PAGE_SIZE)
                            .map((g, i) => (
                            <tr key={g.no} className={i % 2 === 0 ? "bg-white" : "bg-gray-50/60"} style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}>
                              <td className="text-center px-3 py-2 text-gray-400 text-xs">{g.no}</td>
                              <td className="px-4 py-2 font-medium text-gray-800">{g.nama}</td>
                              <td className="px-4 py-2 text-gray-500 font-mono text-xs">{g.nomor}</td>
                              <td className="text-center px-3 py-2">
                                {g.status === "sent"
                                  ? <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold"><FaCheckCircle className="text-[10px]" /> Terkirim</span>
                                  : g.status === "error"
                                  ? <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs font-semibold"><FaTimesCircle className="text-[10px]" /> Error</span>
                                  : <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">Pending</span>
                                }
                              </td>
                              <td className="text-center px-3 py-2">
                                <button
                                  onClick={() => {
                                    const invUrl = blastUrl.trim();
                                    if (!invUrl) { setBlastMsg({ type: "err", text: "Isi Base URL Undangan terlebih dahulu." }); return; }
                                    const guestUrl = `${invUrl}?to=${encodeURIComponent(g.nama)}`;
                                    const msg = blastTemplate
                                      .replace(/\{nama\}/gi, g.nama)
                                      .replace(/\{url\}/gi, guestUrl);
                                    const raw = g.nomor;
                                    const nomor = normalizePhone(raw);
                                    window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(msg)}`, "_blank");
                                    setGuestList((prev) => prev.map((x) => x.no === g.no ? { ...x, status: "sent" as const } : x));
                                  }}
                                  disabled={blastSending}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-sans text-xs font-semibold transition-all disabled:opacity-40"
                                  style={{ background: "rgba(37,211,102,0.1)", color: "#128C7E", border: "1px solid rgba(37,211,102,0.3)" }}
                                >
                                  <FaWhatsapp /> Kirim
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Pagination */}
                    {guestList.length > BLAST_PAGE_SIZE && (() => {
                      const totalPages = Math.ceil(guestList.length / BLAST_PAGE_SIZE);
                      const start = (blastPage - 1) * BLAST_PAGE_SIZE + 1;
                      const end   = Math.min(blastPage * BLAST_PAGE_SIZE, guestList.length);
                      return (
                        <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
                          <p className="font-sans text-xs text-gray-400">
                            Menampilkan <strong className="text-gray-600">{start}–{end}</strong> dari <strong className="text-gray-600">{guestList.length}</strong> tamu
                          </p>
                          <div className="flex items-center gap-1">
                            {/* Prev */}
                            <button
                              onClick={() => setBlastPage((p) => Math.max(1, p - 1))}
                              disabled={blastPage === 1}
                              className="w-8 h-8 flex items-center justify-center rounded-lg font-sans text-xs font-semibold transition-all disabled:opacity-30"
                              style={{ background: "rgba(0,0,0,0.04)", color: "#374151" }}
                            >
                              <FaArrowLeft className="text-[10px]" />
                            </button>

                            {/* Page numbers */}
                            {Array.from({ length: totalPages }, (_, i) => i + 1)
                              .filter((p) => p === 1 || p === totalPages || Math.abs(p - blastPage) <= 1)
                              .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                                if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...");
                                acc.push(p);
                                return acc;
                              }, [])
                              .map((p, idx) =>
                                p === "..." ? (
                                  <span key={`ellipsis-${idx}`} className="w-8 h-8 flex items-center justify-center font-sans text-xs text-gray-400">…</span>
                                ) : (
                                  <button
                                    key={p}
                                    onClick={() => setBlastPage(p as number)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg font-sans text-xs font-semibold transition-all"
                                    style={{
                                      background: blastPage === p ? "linear-gradient(135deg, #25D366, #128C7E)" : "rgba(0,0,0,0.04)",
                                      color: blastPage === p ? "#fff" : "#374151",
                                    }}
                                  >
                                    {p}
                                  </button>
                                )
                              )
                            }

                            {/* Next */}
                            <button
                              onClick={() => setBlastPage((p) => Math.min(totalPages, p + 1))}
                              disabled={blastPage === totalPages}
                              className="w-8 h-8 flex items-center justify-center rounded-lg font-sans text-xs font-semibold transition-all disabled:opacity-30"
                              style={{ background: "rgba(0,0,0,0.04)", color: "#374151" }}
                            >
                              <FaArrowRight className="text-[10px]" />
                            </button>
                          </div>
                        </div>
                      );
                    })()}
                  </motion.section>
                ) : (
                  /* ── Empty state ── */
                  <motion.section variants={itemVariants} className="bg-white p-10 shadow-sm rounded-2xl flex flex-col items-center gap-4 text-center" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                    <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center">
                      <FaWhatsapp className="text-green-300 text-3xl" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-gray-700 mb-1">Belum ada daftar tamu</p>
                      <p className="font-sans text-xs text-gray-400 max-w-xs">
                        Upload file Excel dengan kolom <strong>Nama</strong> dan <strong>Nomor WA</strong> untuk mulai blast undangan.
                      </p>
                    </div>
                    <button
                      onClick={handleDownloadTemplate}
                      className="flex items-center gap-2 px-4 py-2 font-sans text-xs font-semibold rounded-xl transition-all"
                      style={{ background: "rgba(16,185,129,0.08)", color: "#059669", border: "1px solid rgba(16,185,129,0.3)" }}
                    >
                      <FaDownload /> Download Template Excel
                    </button>
                  </motion.section>
                )}

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        </main>
      </div>

      {/* ── Modal Export Link WA ── */}
      <AnimatePresence>
        {blastLinksModal && (() => {
          const links = buildBlastLinks();
          return (
            <motion.div
              key="blast-links-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[990] flex items-center justify-center p-4"
              style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
              onClick={() => setBlastLinksModal(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.93, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.93, y: 10 }}
                transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
                  <div>
                    <h2 className="font-heading font-bold text-base flex items-center gap-2" style={{ color: "#1A3A5C" }}>
                      <FaWhatsapp className="text-green-500" /> Export Link Blast WA
                    </h2>
                    <p className="font-sans text-xs text-gray-400 mt-0.5">
                      {links.length} link undangan — klik salah satu untuk langsung buka WhatsApp
                    </p>
                  </div>
                  <button
                    onClick={() => setBlastLinksModal(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg transition-all hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                  >
                    <FaTimes />
                  </button>
                </div>

                {/* Body — scrollable list */}
                <div className="overflow-y-auto flex-1 px-6 py-4 space-y-3">
                  {links.length === 0 ? (
                    <p className="font-sans text-sm text-gray-400 text-center py-8">Belum ada tamu di daftar.</p>
                  ) : (
                    links.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border p-3 flex items-start gap-3"
                        style={{ borderColor: "rgba(0,0,0,0.08)", background: idx % 2 === 0 ? "#fff" : "rgba(248,250,252,0.8)" }}
                      >
                        {/* Nomor */}
                        <span className="font-sans text-xs text-gray-400 w-6 shrink-0 pt-0.5 text-right">{idx + 1}.</span>
                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-sans text-sm font-semibold text-gray-800">{item.nama}</p>
                          <p className="font-sans text-xs text-gray-400 font-mono">{item.nomor}</p>
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 mt-2 px-3 py-1.5 rounded-lg font-sans text-xs font-semibold transition-all"
                            style={{ background: "rgba(37,211,102,0.1)", color: "#128C7E", border: "1px solid rgba(37,211,102,0.3)" }}
                          >
                            <FaWhatsapp /> Buka di WhatsApp
                            {item.status === "sent" && (
                              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px]">Terkirim</span>
                            )}
                          </a>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t flex items-center justify-between gap-3 flex-wrap" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
                  <p className="font-sans text-xs text-gray-400">
                    {!blastUrl.trim() && (
                      <span className="text-amber-500">⚠ Base URL belum diisi — link undangan tidak menyertakan URL personal.</span>
                    )}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={async () => {
                        const text = buildBlastLinks()
                          .map((item, i) => `${i + 1}. ${item.nama} (${item.nomor})\n${item.link}`)
                          .join("\n\n");
                        await navigator.clipboard.writeText(text);
                        setBlastMsg({ type: "ok", text: "Semua link berhasil disalin ke clipboard." });
                        setBlastLinksModal(false);
                      }}
                      className="flex items-center gap-2 px-4 py-2 font-sans text-xs font-semibold rounded-xl transition-all"
                      style={{ background: "rgba(99,102,241,0.1)", color: "#4f46e5", border: "1px solid rgba(99,102,241,0.3)" }}
                    >
                      <FaDownload /> Salin Semua
                    </button>
                    <button
                      onClick={() => setBlastLinksModal(false)}
                      className="px-4 py-2 font-sans text-xs font-semibold rounded-xl transition-all"
                      style={{ background: "rgba(0,0,0,0.05)", color: "#374151" }}
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* ── Toast Global ── */}
      <AnimatePresence>
        {settingsMsg && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-[999] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl font-sans text-sm font-semibold pointer-events-none"
            style={{
              background: settingsMsg.type === "ok"
                ? "linear-gradient(135deg, #16a34a, #15803d)"
                : "linear-gradient(135deg, #dc2626, #b91c1c)",
              color: "white",
              boxShadow: settingsMsg.type === "ok"
                ? "0 8px 32px rgba(22,163,74,0.45)"
                : "0 8px 32px rgba(220,38,38,0.45)",
            }}
          >
            <span className="text-base">{settingsMsg.type === "ok" ? "✓" : "✕"}</span>
            {settingsMsg.text}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
