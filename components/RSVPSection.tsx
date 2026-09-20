"use client";

// components/RSVPSection.tsx
// Form RSVP (konfirmasi kehadiran) + kolom ucapan + daftar ucapan tamu
// Tema Soft Blue Elegance

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaCheckCircle, FaTimesCircle, FaQuestionCircle, FaPaperPlane, FaSpinner, FaUserFriends } from "react-icons/fa";
import type { Wish } from "@/lib/db";
import FlowerOrnament from "./FlowerOrnament";

// ──────────────────────────────────────────────
// Komponen: Kartu satu ucapan
// ──────────────────────────────────────────────
function WishCard({ wish }: { wish: Wish }) {
  const attendanceConfig = {
    hadir:        { icon: <FaCheckCircle className="text-green-500" />,  label: "Hadir",       bg: "bg-green-50 text-green-700 border-green-200" },
    tidak_hadir:  { icon: <FaTimesCircle className="text-red-400" />,    label: "Tidak Hadir", bg: "bg-red-50 text-red-600 border-red-200" },
    masih_ragu:   { icon: <FaQuestionCircle className="text-amber-400" />, label: "Masih Ragu", bg: "bg-amber-50 text-amber-700 border-amber-200" },
  };

  const config = attendanceConfig[wish.attendance] ?? attendanceConfig.masih_ragu;

  const formattedDate = new Date(wish.created_at).toLocaleDateString("id-ID", {
    day:   "numeric",
    month: "long",
    year:  "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative p-5 mb-3 last:mb-0 rounded-2xl overflow-hidden"
      style={{
        background: "white",
        border: "1px solid rgba(74,144,217,0.15)",
        borderLeft: "4px solid #4A90D9",
        boxShadow: "0 4px 24px rgba(26,58,92,0.08)",
      }}
    >
      <div className="flex items-start gap-3">
        {/* Avatar inisial — gradient biru */}
        <div
          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-heading font-bold text-white"
          style={{ background: "linear-gradient(135deg, #4A90D9, #2C5282)" }}
        >
          {wish.name.charAt(0).toUpperCase()}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            {/* Nama */}
            <span className="font-heading font-semibold text-sm" style={{ color: "#1A3A5C" }}>
              {wish.name}
            </span>

            {/* Badge kehadiran */}
            <span
              className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-sans border ${config.bg}`}
            >
              {config.icon}
              {config.label}
            </span>

            {/* Badge jumlah tamu — hanya jika hadir */}
            {wish.attendance === "hadir" && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-sans border bg-blue-50 text-blue-700 border-blue-200">
                <FaUserFriends className="text-blue-500" />
                {wish.guest_count} tamu
              </span>
            )}
          </div>

          {/* Pesan */}
          <p className="font-sans text-slate-600 text-sm leading-relaxed break-words">
            {wish.message}
          </p>

          {/* Tanggal */}
          <p className="font-sans text-slate-400 text-xs mt-2">{formattedDate}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Form state
// ──────────────────────────────────────────────
interface FormState {
  name: string;
  attendance: "hadir" | "tidak_hadir" | "masih_ragu" | "";
  guest_count: number;
  message: string;
}

const EMPTY_FORM: FormState = { name: "", attendance: "", guest_count: 1, message: "" };

// ──────────────────────────────────────────────
// Main Component
// ──────────────────────────────────────────────
export default function RSVPSection() {
  const [form, setForm]       = useState<FormState>(EMPTY_FORM);
  const [wishes, setWishes]   = useState<Wish[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  // Ambil ucapan dari API
  const fetchWishes = useCallback(async () => {
    try {
      setFetching(true);
      const res = await fetch("/api/wishes");
      if (!res.ok) throw new Error("Gagal mengambil data.");
      const data = await res.json();
      setWishes(data.wishes ?? []);
    } catch {
      // non-fatal — tampilkan kosong
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    fetchWishes();
  }, [fetchWishes]);

  // Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError("Mohon isi nama Anda.");
      return;
    }
    if (!form.attendance) {
      setError("Mohon pilih status kehadiran.");
      return;
    }
    if (!form.message.trim()) {
      setError("Mohon isi pesan ucapan Anda.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/wishes", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          name:        form.name,
          attendance:  form.attendance,
          guest_count: form.guest_count,
          message:     form.message,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Gagal mengirim ucapan.");
      }

      const data = await res.json();
      // Tambahkan ucapan baru ke atas daftar tanpa refetch
      setWishes((prev) => [data.wish, ...prev]);
      setForm(EMPTY_FORM);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gagal mengirim. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const attendanceOptions = [
    { value: "hadir",       label: "✓  Dengan senang hati, saya akan hadir",  icon: "💙" },
    { value: "tidak_hadir", label: "✗  Maaf, saya tidak dapat hadir",         icon: "💙" },
    { value: "masih_ragu",  label: "?  Masih belum bisa dipastikan",           icon: "💙" },
  ] as const;

  return (
    <section
      id="rsvp"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F0F7FF 0%, #E8F4FD 100%)" }}
    >
      {/* Ornamen bunga sudut — variant sudah dipetakan ke palet biru */}
      <FlowerOrnament position="top-left"     size="md" variant="gold" />
      <FlowerOrnament position="bottom-right" size="md" variant="gold" />

      <div className="relative max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-3">
            <FaHeart className="text-xl" style={{ color: "#4A90D9" }} />
          </div>
          <p className="font-sans text-blue-500 text-xs tracking-[0.4em] uppercase mb-3">
            RSVP &amp; Ucapan
          </p>
          <h2
            className="font-script mb-4"
            style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: "#1A3A5C" }}
          >
            Konfirmasi & Doa
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-blue-300/40" />
            <span className="text-blue-300/60 text-base">❧</span>
            <div className="h-px w-16 bg-blue-300/40" />
          </div>
          <p className="font-serif text-slate-500 text-sm italic mt-4">
            Kehadiran dan doa restu Anda adalah hadiah terindah untuk kami.
          </p>
        </motion.div>

        {/* ── Form RSVP ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative p-6 sm:p-8 mb-10 rounded-3xl"
          style={{
            background: "white",
            border: "1px solid rgba(74,144,217,0.15)",
            boxShadow: "0 4px 24px rgba(26,58,92,0.08)",
          }}
        >
          {/* Sudut dekorasi form */}
          <span className="absolute top-3 left-4 text-blue-300/60 text-base select-none">✦</span>
          <span className="absolute top-3 right-4 text-blue-300/60 text-base select-none">✦</span>
          <span className="absolute bottom-3 left-4 text-blue-300/60 text-base select-none">✦</span>
          <span className="absolute bottom-3 right-4 text-blue-300/60 text-base select-none">✦</span>

          <h3 className="font-heading font-semibold text-lg text-center mb-6" style={{ color: "#1A3A5C" }}>
            Kirim Ucapan &amp; Konfirmasi
          </h3>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Nama */}
            <div>
              <label
                htmlFor="rsvp-name"
                className="block font-sans text-xs tracking-widest uppercase text-slate-500 mb-1.5"
              >
                Nama Lengkap <span className="text-blue-500">*</span>
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Masukkan nama Anda"
                maxLength={150}
                required
                className="w-full px-4 py-3 font-sans text-sm text-slate-700 bg-white transition-colors duration-200 focus:outline-none"
                style={{
                  border: "1px solid rgba(74,144,217,0.25)",
                  borderRadius: "12px",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#4A90D9";
                  e.target.style.boxShadow = "0 0 0 3px rgba(74,144,217,0.15)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(74,144,217,0.25)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Status kehadiran */}
            <div>
              <p className="font-sans text-xs tracking-widest uppercase text-slate-500 mb-2">
                Konfirmasi Kehadiran <span className="text-blue-500">*</span>
              </p>
              <div className="space-y-2">
                {attendanceOptions.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-3 p-3 cursor-pointer transition-all duration-200 rounded-xl"
                    style={{
                      border: `1px solid ${
                        form.attendance === opt.value
                          ? "rgba(74,144,217,0.6)"
                          : "rgba(74,144,217,0.15)"
                      }`,
                      background:
                        form.attendance === opt.value
                          ? "rgba(74,144,217,0.06)"
                          : "transparent",
                    }}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value={opt.value}
                      checked={form.attendance === opt.value}
                      onChange={() => setForm({ ...form, attendance: opt.value })}
                      className="sr-only"
                    />
                    {/* Custom radio */}
                    <span
                      className="flex-shrink-0 w-4 h-4 rounded-full border flex items-center justify-center"
                      style={{
                        borderColor:
                          form.attendance === opt.value ? "#4A90D9" : "#cbd5e1",
                        background:
                          form.attendance === opt.value ? "#4A90D9" : "white",
                      }}
                    >
                      {form.attendance === opt.value && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="font-sans text-sm text-slate-700">
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Jumlah tamu */}
            <div>
              <label htmlFor="rsvp-guest" className="block font-sans text-xs tracking-widest uppercase text-slate-500 mb-1.5">
                Jumlah Tamu <span className="text-blue-500">*</span>
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setForm(f => ({ ...f, guest_count: Math.max(1, f.guest_count - 1) }))}
                  className="w-10 h-10 flex items-center justify-center rounded-full font-bold text-lg transition-colors"
                  style={{ background: "rgba(74,144,217,0.1)", border: "1px solid rgba(74,144,217,0.3)", color: "#2C5282" }}
                >
                  −
                </button>
                <span className="font-heading font-bold text-xl w-8 text-center" style={{ color: "#1A3A5C" }}>
                  {form.guest_count}
                </span>
                <button
                  type="button"
                  onClick={() => setForm(f => ({ ...f, guest_count: Math.min(20, f.guest_count + 1) }))}
                  className="w-10 h-10 flex items-center justify-center rounded-full font-bold text-lg transition-colors"
                  style={{ background: "rgba(74,144,217,0.1)", border: "1px solid rgba(74,144,217,0.3)", color: "#2C5282" }}
                >
                  +
                </button>
                <span className="font-sans text-slate-400 text-xs">orang (maks. 20)</span>
              </div>
            </div>

            {/* Pesan ucapan */}
            <div>
              <label
                htmlFor="rsvp-message"
                className="block font-sans text-xs tracking-widest uppercase text-slate-500 mb-1.5"
              >
                Ucapan & Doa <span className="text-blue-500">*</span>
              </label>
              <textarea
                id="rsvp-message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tuliskan doa dan ucapan terbaik Anda untuk kedua mempelai..."
                rows={4}
                maxLength={1000}
                required
                className="w-full px-4 py-3 font-sans text-sm text-slate-700 bg-white resize-none transition-colors duration-200 focus:outline-none"
                style={{
                  border: "1px solid rgba(74,144,217,0.25)",
                  borderRadius: "12px",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#4A90D9";
                  e.target.style.boxShadow = "0 0 0 3px rgba(74,144,217,0.15)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(74,144,217,0.25)";
                  e.target.style.boxShadow = "none";
                }}
              />
              <p className="font-sans text-slate-400 text-xs mt-1 text-right">
                {form.message.length}/1000
              </p>
            </div>

            {/* Error message */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="font-sans text-sm text-red-600 text-center py-2 rounded-xl"
                  style={{
                    background: "rgba(220,38,38,0.06)",
                    border: "1px solid rgba(220,38,38,0.2)",
                  }}
                >
                  ⚠ {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Success message */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center gap-3 p-3 font-sans text-sm rounded-xl"
                  style={{
                    background: "rgba(22,163,74,0.06)",
                    border: "1px solid rgba(22,163,74,0.3)",
                    color: "#15803d",
                  }}
                >
                  <FaCheckCircle className="text-green-500 flex-shrink-0" />
                  Ucapan Anda telah terkirim. Terima kasih! 🙏
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit button — biru gradient pill */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-sans text-sm font-semibold tracking-[0.15em] uppercase transition-all duration-200 disabled:opacity-60"
              style={{
                background: loading
                  ? "rgba(74,144,217,0.6)"
                  : "linear-gradient(135deg, #4A90D9 0%, #2C5282 100%)",
                color: "#FFFFFF",
                boxShadow: loading ? "none" : "0 4px 20px rgba(74,144,217,0.35)",
              }}
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin text-sm" />
                  Mengirim...
                </>
              ) : (
                <>
                  <FaPaperPlane className="text-sm" />
                  Kirim Ucapan
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* ── Daftar Ucapan ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1 bg-blue-300/40" />
            <h3 className="font-heading font-semibold text-base text-center whitespace-nowrap" style={{ color: "#1A3A5C" }}>
              Ucapan dari Tamu
            </h3>
            <div className="h-px flex-1 bg-blue-300/40" />
          </div>

          {fetching ? (
            <div className="flex justify-center py-10">
              <FaSpinner className="animate-spin text-2xl" style={{ color: "#4A90D9" }} />
            </div>
          ) : wishes.length === 0 ? (
            <p className="font-sans text-slate-400 text-sm text-center py-8 italic">
              Belum ada ucapan. Jadilah yang pertama! 🌸
            </p>
          ) : (
            // Scrollable list — max height dengan overflow-y
            <div
              className="overflow-y-auto pr-2"
              style={{
                maxHeight: "480px",
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(74,144,217,0.4) transparent",
              }}
            >
              <div className="space-y-0">
                {wishes.map((wish) => (
                  <WishCard key={wish.id} wish={wish} />
                ))}
              </div>
            </div>
          )}

          {wishes.length > 0 && (
            <p className="font-sans text-slate-400 text-xs text-center mt-4">
              {wishes.length} ucapan telah diterima
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
