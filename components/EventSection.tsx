"use client";

// components/EventSection.tsx
// Detail Acara — Akad Nikah & Resepsi — tema Soft Blue Elegance (section gelap)

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarPlus, FaClock, FaCalendarAlt } from "react-icons/fa";

// ──────────────────────────────────────────────
// Data Acara — sesuaikan di sini
// ──────────────────────────────────────────────
const EVENTS = [
  {
    id: "akad",
    title: "Akad Nikah",
    day: "Jum'at",
    date: "11 Desember 2026",
    time: "08.00 – 10.00 WIB",
    venue: "Masjid Raya Baiturrahmah",
    address: "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
    mapsUrl: "https://maps.google.com/?q=Masjid+Raya+Baiturrahmah+Padang",
    calendarEvent: {
      title: "Akad Nikah Mona & Bana",
      start: "20261211T010000Z", // UTC: 08.00 WIB = 01.00 UTC
      end:   "20261211T030000Z",
      details: "Akad Nikah Mona & Bana di Masjid Raya Baiturrahmah, Padang",
      location: "Masjid Raya Baiturrahmah, Padang",
    },
    icon: "🕌",
  },
  {
    id: "resepsi",
    title: "Resepsi Pernikahan",
    day: "Jum'at",
    date: "11 Desember 2026",
    time: "10.00 – 21.00 WIB",
    venue: "Gedung Serbaguna Minang Fantasi",
    address: "Jl. Prof. Dr. Hamka No. 5, Tabing, Koto Tangah, Kota Padang, Sumatera Barat 25172",
    mapsUrl: "https://maps.google.com/?q=Gedung+Minang+Fantasi+Padang",
    calendarEvent: {
      title: "Resepsi Pernikahan Mona & Bana",
      start: "20261211T030000Z", // 10.00 WIB = 03.00 UTC
      end:   "20261211T140000Z", // 21.00 WIB = 14.00 UTC
      details: "Resepsi Pernikahan Mona & Bana di Gedung Serbaguna Minang Fantasi, Padang",
      location: "Gedung Serbaguna Minang Fantasi, Padang",
    },
    icon: "🏛️",
  },
] as const;
// ──────────────────────────────────────────────

function buildGoogleCalendarUrl(event: typeof EVENTS[number]["calendarEvent"]) {
  const base = "https://www.google.com/calendar/render?action=TEMPLATE";
  const params = new URLSearchParams({
    text:     event.title,
    dates:    `${event.start}/${event.end}`,
    details:  event.details,
    location: event.location,
  });
  return `${base}&${params.toString()}`;
}

const cardVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

// ──────────────────────────────────────────────
// Event Card — kartu putih melengkung
// ──────────────────────────────────────────────
function EventCard({ event }: { event: typeof EVENTS[number] }) {
  return (
    <motion.div
      variants={cardVariants}
      className="relative flex flex-col items-center text-center p-8 sm:p-10"
      style={{
        background: "white",
        borderRadius: "24px",
        border: "1px solid rgba(74,144,217,0.15)",
        boxShadow: "0 4px 24px rgba(26,58,92,0.08)",
      }}
    >
      {/* Sudut dekorasi */}
      <span className="absolute top-3 left-4 text-blue-300/60 text-base select-none">✦</span>
      <span className="absolute top-3 right-4 text-blue-300/60 text-base select-none">✦</span>
      <span className="absolute bottom-3 left-4 text-blue-300/60 text-base select-none">✦</span>
      <span className="absolute bottom-3 right-4 text-blue-300/60 text-base select-none">✦</span>

      {/* Ikon */}
      <span className="text-4xl mb-4 block">{event.icon}</span>

      {/* Label */}
      <p className="font-sans text-blue-500 text-xs tracking-[0.35em] uppercase mb-2">
        {event.title}
      </p>

      {/* Garis dekoratif */}
      <div className="flex items-center gap-2 mb-5">
        <div className="h-px w-8 bg-blue-300/40" />
        <span className="text-blue-300/60 text-xs">✦</span>
        <div className="h-px w-8 bg-blue-300/40" />
      </div>

      {/* Hari */}
      <p className="font-sans text-slate-500 text-xs tracking-widest uppercase mb-1">
        {event.day}
      </p>

      {/* Tanggal */}
      <h3 className="font-heading font-bold text-xl sm:text-2xl mb-3" style={{ color: "#1A3A5C" }}>
        {event.date}
      </h3>

      {/* Jam */}
      <div className="flex items-center gap-2 text-slate-600 mb-4">
        <FaClock className="text-sm flex-shrink-0" style={{ color: "#4A90D9" }} />
        <span className="font-sans text-sm">{event.time}</span>
      </div>

      {/* Garis pemisah */}
      <div className="w-12 h-px bg-blue-300/40 mb-4" />

      {/* Nama Venue */}
      <div className="flex items-start gap-2 justify-center mb-2">
        <FaMapMarkerAlt className="text-base flex-shrink-0 mt-0.5" style={{ color: "#1A3A5C" }} />
        <p className="font-heading font-semibold text-base leading-snug" style={{ color: "#1A3A5C" }}>
          {event.venue}
        </p>
      </div>

      {/* Alamat lengkap */}
      <p className="font-sans text-slate-500 text-xs leading-relaxed mb-6 max-w-xs">
        {event.address}
      </p>

      {/* Tombol aksi */}
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
        {/* Tombol Maps — biru solid pill */}
        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-sans text-xs tracking-wide font-semibold transition-all duration-200 hover:shadow-lg active:scale-95"
          style={{
            background: "linear-gradient(135deg, #4A90D9 0%, #2C5282 100%)",
            color: "#FFFFFF",
            boxShadow: "0 4px 16px rgba(74,144,217,0.35)",
          }}
        >
          <FaMapMarkerAlt className="text-sm" />
          Lihat Lokasi
        </a>

        {/* Tombol Calendar — outline biru pill */}
        <a
          href={buildGoogleCalendarUrl(event.calendarEvent)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-sans text-xs tracking-wide font-semibold transition-all duration-200 hover:shadow-lg active:scale-95"
          style={{
            background: "transparent",
            color: "#2C5282",
            border: "1px solid rgba(74,144,217,0.6)",
          }}
        >
          <FaCalendarPlus className="text-sm" />
          Simpan Kalender
        </a>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Countdown Timer
// ──────────────────────────────────────────────
const WEDDING_DATE = new Date("2026-12-11T08:00:00+07:00");

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const tick = () => {
      const diff = WEDDING_DATE.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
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
  }, []);

  if (!mounted) return null;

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
            {/* Countdown box — navy, border biru, teks biru terang */}
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-2xl font-heading font-bold text-2xl sm:text-3xl"
              style={{
                background: "rgba(15,35,64,0.85)",
                border: "1px solid rgba(74,144,217,0.5)",
                boxShadow: "0 2px 16px rgba(0,0,0,0.25)",
                color: "#93C5FD",
              }}
            >
              {String(value).padStart(2, "0")}
            </div>
            <span className="font-sans text-blue-200/70 text-xs mt-1.5 tracking-widest uppercase">
              {label}
            </span>
          </div>
          {i < 3 && (
            <span className="font-heading text-2xl font-bold mb-5" style={{ color: "#4A90D9" }}>:</span>
          )}
        </div>
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────
// Main Component
// ──────────────────────────────────────────────
export default function EventSection() {
  return (
    <section
      id="acara"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0F2340 0%, #1A3A5C 60%, #2C5282 100%)" }}
    >
      {/* Background ornamen */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, #4A90D9 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-4"
        >
          <p className="font-sans text-blue-300/70 text-xs tracking-[0.4em] uppercase mb-3">
            Save the Date
          </p>
          <h2
            className="font-script mb-4"
            style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: "#93C5FD" }}
          >
            Detail Acara
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-blue-300/40" />
            <FaCalendarAlt className="text-sm" style={{ color: "#4A90D9" }} />
            <div className="h-px w-16 bg-blue-300/40" />
          </div>
          <p className="font-serif text-blue-100/70 text-sm italic mt-4 max-w-sm mx-auto">
            Dengan penuh syukur dan bahagia, kami mengundang Bapak/Ibu/Saudara/i untuk
            hadir dan memberikan doa restu.
          </p>
        </motion.div>

        {/* Countdown */}
        <CountdownTimer />

        {/* Kartu acara */}
        <motion.div
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.25 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {EVENTS.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </motion.div>

        {/* Dresscode */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <p className="font-sans text-blue-200/50 text-xs tracking-widest uppercase mb-1">
            Dresscode
          </p>
          <p className="font-serif text-blue-200/90 text-base">
            Navy · Soft Blue · Silver
          </p>
        </motion.div>
      </div>
    </section>
  );
}
