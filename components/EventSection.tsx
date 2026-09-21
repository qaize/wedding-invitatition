"use client";

// components/EventSection.tsx
// Detail Acara — Akad Nikah & Resepsi — tema Soft Blue Elegance
// Data venue, tanggal, jam diambil dari /api/settings

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarPlus, FaClock, FaCalendarAlt } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";
import { type SectionVariant, SECTION_BG, SECTION_COLORS } from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────
interface EventData {
  id:       string;
  title:    string;
  day:      string;
  date:     string;
  time:     string;
  venue:    string;
  address:  string;
  mapsUrl:  string;
  icon:     string;
  calTitle: string;
  calStart: string;
  calEnd:   string;
  calDetails:  string;
  calLocation: string;
}

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────
function buildCalendarUrl(e: EventData) {
  const base   = "https://www.google.com/calendar/render?action=TEMPLATE";
  const params = new URLSearchParams({
    text:     e.calTitle,
    dates:    `${e.calStart}/${e.calEnd}`,
    details:  e.calDetails,
    location: e.calLocation,
  });
  return `${base}&${params.toString()}`;
}

/** ISO date string "YYYY-MM-DD" → UTC calendar stamps for akad (08:00 WIB) and resepsi (10:00–21:00 WIB) */
function buildStamps(iso: string) {
  const d = iso.replace(/-/g, ""); // "20261211"
  return {
    akad:        { start: `${d}T010000Z`, end: `${d}T030000Z` },
    resepsi:     { start: `${d}T030000Z`, end: `${d}T140000Z` },
  };
}

const cardVariants = {
  hidden:  { opacity: 0, y: 40, filter: "blur(5px)" },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)", transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] } },
};

// ──────────────────────────────────────────────
// SVG Icons — monokrom elegan, satu warna biru
// ──────────────────────────────────────────────

// Dua cincin interlocking dengan detail batu permata & kilau
function RingsIcon({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow / glow halus di bawah */}
      <ellipse cx="32" cy="52" rx="18" ry="3" fill="var(--color-primary)" opacity="0.12" />

      {/* ── Cincin kanan (dirender dulu = di belakang) ── */}
      {/* Band cincin kanan */}
      <circle cx="38" cy="30" r="13" stroke="var(--color-primary)" strokeWidth="3.5" fill="none" />
      {/* Highlight band kanan */}
      <circle cx="38" cy="30" r="13" stroke="url(#ringShineR)" strokeWidth="1" fill="none" opacity="0.5" />
      {/* Batu permata kanan — diamond shape */}
      <polygon points="38,10 41.5,14 38,17.5 34.5,14" fill="var(--color-primary)" opacity="0.9" />
      <polygon points="38,10 41.5,14 38,12.5" fill="white" opacity="0.35" />
      {/* Kilau kecil band kanan */}
      <circle cx="48" cy="24" r="1.2" fill="var(--color-primary)" opacity="0.4" />

      {/* Overlap mask — bagian cincin kiri yang lewat di depan cincin kanan */}
      {/* Dirender sebagai arc putih untuk efek interlock */}
      <path d="M31.5 19 Q25 24.5 25.5 30 Q26 35.5 31.5 41"
        stroke="white" strokeWidth="4.5" fill="none" strokeLinecap="round" />

      {/* ── Cincin kiri (di depan) ── */}
      {/* Band cincin kiri */}
      <circle cx="26" cy="30" r="13" stroke="var(--color-primary)" strokeWidth="3.5" fill="none" />
      {/* Highlight band kiri */}
      <circle cx="26" cy="30" r="13" stroke="url(#ringShineL)" strokeWidth="1" fill="none" opacity="0.5" />
      {/* Batu permata kiri — diamond shape */}
      <polygon points="26,10 29.5,14 26,17.5 22.5,14" fill="var(--color-primary)" opacity="0.9" />
      <polygon points="26,10 29.5,14 26,12.5" fill="white" opacity="0.35" />
      {/* Kilau kecil band kiri */}
      <circle cx="16" cy="24" r="1.2" fill="var(--color-primary)" opacity="0.4" />

      {/* Titik sparkle kecil di atas */}
      <path d="M32 5 L32.5 7 L34 7.5 L32.5 8 L32 10 L31.5 8 L30 7.5 L31.5 7 Z"
        fill="var(--color-primary)" opacity="0.5" />

      <defs>
        <linearGradient id="ringShineL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ringShineR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Ornamen masjid + bulan sabit — simbol walimah / resepsi
function WalimahIcon({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow bawah */}
      <ellipse cx="32" cy="58" rx="16" ry="2.5" fill="var(--color-primary)" opacity="0.12" />

      {/* ── Kubah masjid utama ── */}
      {/* Badan kubah */}
      <path d="M20 36 Q20 22 32 18 Q44 22 44 36 Z"
        fill="var(--color-primary)" opacity="0.15" />
      <path d="M20 36 Q20 22 32 18 Q44 22 44 36"
        stroke="var(--color-primary)" strokeWidth="2.2" fill="none" strokeLinejoin="round" />

      {/* Menara kiri */}
      <rect x="14" y="28" width="5" height="14" rx="1" fill="var(--color-primary)" opacity="0.7" />
      <path d="M14 28 Q16.5 23 19 28Z" fill="var(--color-primary)" opacity="0.9" />

      {/* Menara kanan */}
      <rect x="45" y="28" width="5" height="14" rx="1" fill="var(--color-primary)" opacity="0.7" />
      <path d="M45 28 Q47.5 23 50 28Z" fill="var(--color-primary)" opacity="0.9" />

      {/* Pintu utama */}
      <path d="M27 42 L27 36 Q32 32 37 36 L37 42 Z"
        fill="var(--color-primary)" opacity="0.25" />
      <path d="M27 42 L27 36 Q32 32 37 36 L37 42"
        stroke="var(--color-primary)" strokeWidth="1.8" fill="none" />

      {/* Lantai / alas */}
      <rect x="12" y="42" width="40" height="3" rx="1.5" fill="var(--color-primary)" opacity="0.6" />

      {/* ── Bulan sabit di puncak ── */}
      <g transform="translate(32, 13)">
        {/* Bulan sabit */}
        <path d="M0 -6 A6 6 0 1 1 0 6 A4 4 0 1 0 0 -6Z"
          fill="var(--color-primary)" />
        {/* Bintang kecil di samping bulan */}
        <path d="M8 -3 L8.6 -1.2 L10.5 -1.2 L9 -0.1 L9.6 1.7 L8 0.6 L6.4 1.7 L7 -0.1 L5.5 -1.2 L7.4 -1.2 Z"
          fill="var(--color-primary)" opacity="0.85" transform="scale(0.85)" />
      </g>

      {/* Jendela kecil kiri & kanan */}
      <ellipse cx="23" cy="33" rx="2" ry="2.5" fill="none" stroke="var(--color-primary)" strokeWidth="1.3" opacity="0.6" />
      <ellipse cx="41" cy="33" rx="2" ry="2.5" fill="none" stroke="var(--color-primary)" strokeWidth="1.3" opacity="0.6" />

      {/* Sparkle kecil di kiri atas */}
      <path d="M8 10 L8.4 11.6 L10 12 L8.4 12.4 L8 14 L7.6 12.4 L6 12 L7.6 11.6 Z"
        fill="var(--color-primary)" opacity="0.4" />
    </svg>
  );
}

// ──────────────────────────────────────────────
// Single Event Card — satu venue, dua waktu
// ──────────────────────────────────────────────
function EventCard({
  day, date, akadTime, resepsiTime,
  venue, address, mapsUrl,
  calAkad, calResepsi,
}: {
  day: string; date: string;
  akadTime: string; resepsiTime: string;
  venue: string; address: string; mapsUrl: string;
  calAkad: EventData; calResepsi: EventData;
}) {
  return (
    <motion.div
      variants={cardVariants}
      className="relative flex flex-col items-center text-center p-8 sm:p-10 max-w-lg mx-auto w-full"
      style={{
        background:   "white",
        borderRadius: "24px",
        border:       "1px solid rgba(var(--rgb-primary),0.15)",
        boxShadow:    "0 4px 24px rgba(var(--rgb-dark-mid),0.08)",
      }}
    >
      <span className="absolute top-3 left-4 text-base select-none" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}>✦</span>
      <span className="absolute top-3 right-4 text-base select-none" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}>✦</span>
      <span className="absolute bottom-3 left-4 text-base select-none" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}>✦</span>
      <span className="absolute bottom-3 right-4 text-base select-none" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}>✦</span>

      {/* Hari & Tanggal */}
      <p className="font-sans text-xs tracking-[0.35em] uppercase mb-1" style={{ color: "var(--color-primary)" }}>{day}</p>
      <h3 className="font-heading font-bold text-2xl sm:text-3xl mb-5" style={{ color: "var(--color-dark-mid)" }}>{date}</h3>

      <div className="flex items-center gap-2 mb-6 w-full">
        <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary-light),0.35)" }} />
        <span className="text-xs" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}>✦</span>
        <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary-light),0.35)" }} />
      </div>

      {/* Dua baris waktu */}
      <div className="w-full space-y-3 mb-6">
        {/* Akad Nikah */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl"
          style={{ background: "rgba(var(--rgb-primary),0.05)", border: "1px solid rgba(var(--rgb-primary),0.12)" }}>
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(var(--rgb-primary),0.10)" }}>
              <RingsIcon size={20} />
            </div>
            <span className="font-sans text-xs font-semibold tracking-wide" style={{ color: "var(--color-dark-mid)" }}>Akad Nikah</span>
          </div>
          <div className="flex items-center gap-1.5 text-right">
            <FaClock className="text-xs flex-shrink-0" style={{ color: "var(--color-primary)" }} />
            <span className="font-sans text-xs" style={{ color: "var(--color-dark-light)" }}>{akadTime}</span>
          </div>
        </div>

        {/* Resepsi */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl"
          style={{ background: "rgba(var(--rgb-primary),0.05)", border: "1px solid rgba(var(--rgb-primary),0.12)" }}>
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(var(--rgb-primary),0.10)" }}>
              <WalimahIcon size={20} />
            </div>
            <span className="font-sans text-xs font-semibold tracking-wide" style={{ color: "var(--color-dark-mid)" }}>Resepsi Pernikahan</span>
          </div>
          <div className="flex items-center gap-1.5 text-right">
            <FaClock className="text-xs flex-shrink-0" style={{ color: "var(--color-primary)" }} />
            <span className="font-sans text-xs" style={{ color: "var(--color-dark-light)" }}>{resepsiTime}</span>
          </div>
        </div>
      </div>

      <div className="w-12 h-px mb-5" style={{ background: "rgba(var(--rgb-primary-light),0.40)" }} />

      {/* Venue */}
      <div className="flex items-start gap-2 justify-center mb-2">
        <FaMapMarkerAlt className="text-base flex-shrink-0 mt-0.5" style={{ color: "var(--color-dark-mid)" }} />
        <p className="font-heading font-semibold text-base leading-snug" style={{ color: "var(--color-dark-mid)" }}>{venue}</p>
      </div>
      <p className="font-sans text-slate-500 text-xs leading-relaxed mb-7 max-w-xs">{address}</p>

      {/* Tombol aksi */}
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
        <a
          href={mapsUrl}
          target="_blank" rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-sans text-xs tracking-wide font-semibold transition-all duration-200 hover:shadow-lg active:scale-95"
          style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-dark-light) 100%)", color: "#FFFFFF", boxShadow: "0 4px 16px rgba(var(--rgb-primary),0.35)" }}
        >
          <FaMapMarkerAlt className="text-sm" /> Lihat Lokasi
        </a>
        <div className="flex gap-2 flex-1">
          <a
            href={buildCalendarUrl(calAkad)}
            target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full font-sans text-xs tracking-wide font-semibold transition-all duration-200 hover:shadow-lg active:scale-95"
            style={{ background: "transparent", color: "var(--color-dark-light)", border: "1px solid rgba(var(--rgb-primary),0.6)" }}
            title="Simpan Akad ke Kalender"
          >
            <FaCalendarPlus className="text-sm" /> Akad
          </a>
          <a
            href={buildCalendarUrl(calResepsi)}
            target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full font-sans text-xs tracking-wide font-semibold transition-all duration-200 hover:shadow-lg active:scale-95"
            style={{ background: "transparent", color: "var(--color-dark-light)", border: "1px solid rgba(var(--rgb-primary),0.6)" }}
            title="Simpan Resepsi ke Kalender"
          >
            <FaCalendarPlus className="text-sm" /> Resepsi
          </a>
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Countdown Timer
// ──────────────────────────────────────────────
function CountdownTimer({ dateIso, variant }: { dateIso: string; variant: SectionVariant }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date(`${dateIso}T08:00:00+07:00`);
    const tick = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) { setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setTimeLeft({
        days:    Math.floor(diff / 86_400_000),
        hours:   Math.floor((diff % 86_400_000) / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1_000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [dateIso]);

  if (!mounted) return null;

  const isLight = variant === "light";
  const boxBg     = isLight ? "rgba(var(--rgb-dark-mid),0.08)"  : "rgba(var(--rgb-dark),0.85)";
  const boxBorder = isLight ? "rgba(var(--rgb-primary),0.3)"  : "rgba(var(--rgb-primary),0.5)";
  const boxShadow = isLight ? "0 2px 12px rgba(var(--rgb-dark-mid),0.1)" : "0 2px 16px rgba(0,0,0,0.25)";
  const numColor  = isLight ? "var(--color-dark-mid)"         : "var(--color-primary-light)";
  const lblColor  = isLight ? "var(--color-primary)"           : "rgba(var(--rgb-primary-light),0.70)";
  const sepColor  = isLight ? "var(--color-primary)"           : "var(--color-primary)";

  const units = [
    { label: "Hari",   value: timeLeft.days },
    { label: "Jam",    value: timeLeft.hours },
    { label: "Menit",  value: timeLeft.minutes },
    { label: "Detik",  value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5 mt-8 mb-10">
      {units.map(({ label, value }, i) => (
        <div key={label} className="flex items-center gap-3 sm:gap-5">
          <div className="flex flex-col items-center">
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-2xl font-heading font-bold text-2xl sm:text-3xl"
              style={{ background: boxBg, border: `1px solid ${boxBorder}`, boxShadow, color: numColor }}
            >
              {String(value).padStart(2, "0")}
            </div>
            <span className="font-sans text-xs mt-1.5 tracking-widest uppercase" style={{ color: lblColor }}>{label}</span>
          </div>
          {i < 3 && <span className="font-heading text-2xl font-bold mb-5" style={{ color: sepColor }}>:</span>}
        </div>
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────
// Main Component
// ──────────────────────────────────────────────
export default function EventSection({ variant = "dark" }: { variant?: SectionVariant }) {
  const [raw, setRaw] = useState<Record<string, string> | null>(null);
  const c = SECTION_COLORS[variant];
  const [sectionOrnamentKey, setSectionOrnamentKey] = useState("corner");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => setRaw(data.settings ?? null))
      .catch(() => {});
  }, []);

  const get = (key: string, fallback: string) => raw?.[key] ?? fallback;

  const day        = get("wedding_day",    "Jum'at");
  const date       = get("wedding_date",   "11 Desember 2026");
  const dateIso    = get("wedding_date_iso", "2026-12-11");
  const akadTime   = get("akad_time",      "08.00 – 10.00 WIB");
  const resepsiTime= get("resepsi_time",   "10.00 – 21.00 WIB");
  const brideNick  = get("bride_nickname", "Mona");
  const groomNick  = get("groom_nickname", "Bana");
  const coupleNames = `${brideNick} & ${groomNick}`;
  const stamps     = buildStamps(dateIso);

  return (
    <section
      id="acara"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament(sectionOrnamentKey)} variant={variant} />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(var(--rgb-primary),0.10)" }} />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(var(--rgb-primary),0.10)" }} />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, var(--color-primary) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      </div>

      <div className="relative max-w-5xl mx-auto">
        <ScrollReveal direction="up" duration={0.85} className="text-center mb-4">
          <p className="font-sans text-xs tracking-[0.4em] uppercase mb-3" style={{ color: c.label }}>Tandai Tanggalnya</p>
          <h2 className="font-script mb-4" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: c.titleScript }}>
            Detail Acara
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <FaCalendarAlt className="text-sm" style={{ color: c.dividerIcon }} />
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
          <p className="font-serif text-sm italic mt-4 max-w-sm mx-auto" style={{ color: c.subtitle }}>
            Dengan penuh syukur dan bahagia, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu.
          </p>
        </ScrollReveal>

        <CountdownTimer dateIso={dateIso} variant={variant} />

        <motion.div
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.22 } } }}
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
          className="flex justify-center"
        >
          <EventCard
            day={day}
            date={date}
            akadTime={akadTime}
            resepsiTime={resepsiTime}
            venue={get("akad_venue", "Masjid Raya Baiturrahmah")}
            address={get("akad_address", "")}
            mapsUrl={get("akad_maps_url", "")}
            calAkad={{
              id: "akad", title: "Akad Nikah", day, date, time: akadTime, icon: "🕌",
              venue:       get("akad_venue",   "Masjid Raya Baiturrahmah"),
              address:     get("akad_address", ""),
              mapsUrl:     get("akad_maps_url",""),
              calTitle:    `Akad Nikah ${coupleNames}`,
              calStart:    stamps.akad.start,
              calEnd:      stamps.akad.end,
              calDetails:  `Akad Nikah ${coupleNames}`,
              calLocation: get("akad_venue",   ""),
            }}
            calResepsi={{
              id: "resepsi", title: "Resepsi Pernikahan", day, date, time: resepsiTime, icon: "🏛️",
              venue:       get("resepsi_venue",   "Gedung Serbaguna Minang Fantasi"),
              address:     get("resepsi_address", ""),
              mapsUrl:     get("resepsi_maps_url",""),
              calTitle:    `Resepsi Pernikahan ${coupleNames}`,
              calStart:    stamps.resepsi.start,
              calEnd:      stamps.resepsi.end,
              calDetails:  `Resepsi Pernikahan ${coupleNames}`,
              calLocation: get("resepsi_venue",   ""),
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}




