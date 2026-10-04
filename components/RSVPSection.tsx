"use client";

// components/RSVPSection.tsx
// Form RSVP (konfirmasi kehadiran) + kolom ucapan + daftar ucapan tamu
// Tema Soft Blue Elegance

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { FaHeart, FaCheckCircle, FaTimesCircle, FaQuestionCircle, FaPaperPlane, FaSpinner } from "react-icons/fa";
import type { Wish } from "@/lib/db";
import FlowerOrnament from "./FlowerOrnament";
import ScrollReveal from "./ScrollReveal";
import { type SectionVariant, SECTION_BG, SECTION_COLORS } from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

// ──────────────────────────────────────────────
// Komponen: Kartu satu ucapan
// ──────────────────────────────────────────────
function WishCard({ wish, variant = "light" }: { wish: Wish; variant?: SectionVariant }) {
  const c = SECTION_COLORS[variant];
  const isDark = variant === "dark";

  const attendanceConfig = {
    hadir:        { icon: <FaCheckCircle className="text-green-500" />,   label: "Hadir",       bg: isDark ? "bg-green-900/40 text-green-300 border-green-700" : "bg-green-50 text-green-700 border-green-200" },
    tidak_hadir:  { icon: <FaTimesCircle className="text-red-400" />,     label: "Tidak Hadir", bg: isDark ? "bg-red-900/40 text-red-300 border-red-700"       : "bg-red-50 text-red-600 border-red-200" },
    masih_ragu:   { icon: <FaQuestionCircle className="text-amber-400" />, label: "Masih Ragu", bg: isDark ? "bg-amber-900/40 text-amber-300 border-amber-700"  : "bg-amber-50 text-amber-700 border-amber-200" },
  };
  const config = attendanceConfig[wish.attendance] ?? attendanceConfig.masih_ragu;

  const dt = new Date(wish.created_at);
  const formattedDate = dt.toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric",
  });
  const formattedTime = dt.toLocaleTimeString("id-ID", {
    hour: "2-digit", minute: "2-digit",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative p-5 mb-3 last:mb-0 rounded-2xl overflow-hidden"
      style={{
        background:  c.cardBg,
        border:      `1px solid ${c.cardBorder}`,
        borderLeft:  "4px solid var(--color-primary)",
        boxShadow:   c.cardShadow,
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-heading font-bold text-white"
          style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-dark-light))" }}
        >
          {wish.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="font-heading font-semibold text-sm" style={{ color: c.title }}>
              {wish.name}
            </span>
            <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-sans border ${config.bg}`}>
              {config.icon} {config.label}
            </span>
          </div>
          <p className="font-sans text-sm leading-relaxed break-words" style={{ color: c.text }}>{wish.message}</p>
          <p className="font-sans text-xs mt-2" style={{ color: c.ornament }}>
            {formattedDate} · {formattedTime}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Form state
// ──────────────────────────────────────────────
interface FormState {
  name:        string;
  attendance:  "hadir" | "tidak_hadir" | "masih_ragu" | "";
  guest_count: number;
  message:     string;
}

const EMPTY_FORM: FormState = { name: "", attendance: "", guest_count: 1, message: "" };

const GUEST_LIMIT = 10;

// ──────────────────────────────────────────────
// Main Component
// ──────────────────────────────────────────────
export default function RSVPSection({ variant = "light" }: { variant?: SectionVariant }) {
  const searchParams = useSearchParams();
  const c = SECTION_COLORS[variant];
  const [sectionOrnamentKey, setSectionOrnamentKey] = useState("corner");
  const [form, setForm]         = useState<FormState>(EMPTY_FORM);
  const [wishes, setWishes]     = useState<Wish[]>([]);
  const [loading, setLoading]   = useState(false);
  const [fetching, setFetching] = useState(true);
  const [success, setSuccess]   = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [visible, setVisible]   = useState(true);

  // Pre-fill nama dari ?to= URL param
  useEffect(() => {
    const to = searchParams.get("to");
    if (to) {
      setForm((f) => ({ ...f, name: decodeURIComponent(to) }));
    }
  }, [searchParams]);

  // Cek visibilitas section dari settings
  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        setVisible(s.show_section_rsvp !== "0");
      
        // Baca section_ornament
        const s2 = data.settings ?? {};
        setSectionOrnamentKey(s2.section_ornament || "corner");
      })
      .catch(() => {});
  }, []);

  // ── Pagination state ──
  const WISHES_PER_PAGE = 5;
  const [wishPage, setWishPage]           = useState(1);
  const [wishTotal, setWishTotal]         = useState(0);
  const [wishTotalPages, setWishTotalPages] = useState(1);
  const [showQuickChat, setShowQuickChat] = useState(false);

  // Ambil ucapan dari API
  const fetchWishes = useCallback(async (page = 1) => {
    try {
      setFetching(true);
      const res = await fetch(`/api/wishes?page=${page}&limit=${WISHES_PER_PAGE}`);
      if (!res.ok) throw new Error("Gagal mengambil data.");
      const data = await res.json();
      setWishes(data.wishes ?? []);
      setWishTotal(data.total ?? 0);
      setWishTotalPages(data.totalPages ?? 1);
    } catch {
      // non-fatal
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => { fetchWishes(wishPage); }, [fetchWishes, wishPage]);

  // Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.name.trim())    { setError("Mohon isi nama Anda."); return; }
    if (!form.attendance)     { setError("Mohon pilih status kehadiran."); return; }
    if (!form.message.trim()) { setError("Mohon isi pesan ucapan Anda."); return; }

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
      setForm(EMPTY_FORM);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
      // Kembali ke halaman 1 agar ucapan baru langsung kelihatan
      setWishPage(1);
      fetchWishes(1);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gagal mengirim. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const attendanceOptions = [
    { value: "hadir",       label: "Dengan senang hati, saya akan hadir",  icon: <FaCheckCircle className="text-green-500" /> },
    { value: "tidak_hadir", label: "Maaf, saya tidak dapat hadir",          icon: <FaTimesCircle className="text-red-400" /> },
    { value: "masih_ragu",  label: "Masih belum bisa dipastikan",           icon: <FaQuestionCircle className="text-amber-400" /> },
  ] as const;

  if (!visible) return null;

  return (
    <section
      id="rsvp"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament(sectionOrnamentKey)} variant={variant} />
      <FlowerOrnament position="top-left"     size="md" variant="gold" />
      <FlowerOrnament position="bottom-right" size="md" variant="gold" />

      <div className="relative max-w-2xl mx-auto">
        {/* Header */}
        <ScrollReveal direction="up" duration={0.8} className="text-center mb-12">
          <div className="flex justify-center mb-3">
            <FaHeart className="text-xl" style={{ color: c.label }} />
          </div>
          <p className="font-sans text-xs tracking-[0.4em] uppercase mb-3" style={{ color: c.label }}>Konfirmasi &amp; Ucapan</p>
          <h2 className="font-script mb-4" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: c.titleScript }}>
            Konfirmasi &amp; Doa
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base" style={{ color: c.dividerIcon }}>❧</span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
          <p className="font-serif text-sm italic mt-4" style={{ color: c.subtitle }}>
            Kehadiran dan doa restu Anda adalah hadiah terindah untuk kami.
          </p>
        </ScrollReveal>

        {/* ── Form RSVP ── */}
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative p-6 sm:p-8 mb-10 rounded-3xl"
          style={{
            background:  "white",
            border:      "1px solid rgba(var(--rgb-primary),0.15)",
            boxShadow:   "0 4px 24px rgba(var(--rgb-dark-mid),0.08)",
          }}
        >
          {/* Sudut dekorasi */}
          <span className="absolute top-3 left-4 text-base select-none pointer-events-none" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}>✦</span>
          <span className="absolute top-3 right-4 text-base select-none pointer-events-none" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}>✦</span>
          <span className="absolute bottom-3 left-4 text-base select-none pointer-events-none" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}>✦</span>
          <span className="absolute bottom-3 right-4 text-base select-none pointer-events-none" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}>✦</span>

          <h3 className="font-heading font-semibold text-lg text-center mb-6" style={{ color: "var(--color-dark-mid)" }}>
            Kirim Ucapan &amp; Konfirmasi
          </h3>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Nama */}
            <div>
              <label htmlFor="rsvp-name" className="block font-sans text-xs tracking-widest uppercase text-slate-500 mb-1.5">
                Nama Lengkap <span style={{ color: "var(--color-primary)" }}>*</span>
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
                style={{ border: "1px solid rgba(var(--rgb-primary),0.25)", borderRadius: "12px" }}
                onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(var(--rgb-primary),0.15)"; }}
                onBlur={(e)  => { e.target.style.borderColor = "rgba(var(--rgb-primary),0.25)"; e.target.style.boxShadow = "none"; }}
              />
            </div>

            {/* Konfirmasi kehadiran */}
            <div>
              <p className="font-sans text-xs tracking-widest uppercase text-slate-500 mb-2">
                Konfirmasi Kehadiran <span style={{ color: "var(--color-primary)" }}>*</span>
              </p>
              <div className="space-y-2">
                {attendanceOptions.map((opt) => {
                  const isSelected = form.attendance === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className="flex items-center gap-3 p-3 cursor-pointer transition-all duration-200 rounded-xl select-none"
                      style={{
                        border:     `1px solid ${isSelected ? "rgba(var(--rgb-primary),0.6)" : "rgba(var(--rgb-primary),0.15)"}`,
                        background: isSelected ? "rgba(var(--rgb-primary),0.06)" : "transparent",
                      }}
                    >
                      <input
                        type="radio"
                        name="attendance"
                        value={opt.value}
                        checked={isSelected}
                        onChange={() => setForm((f) => ({
                        ...f,
                        attendance: opt.value,
                        // reset jumlah tamu kalau tidak hadir
                        guest_count: opt.value === "hadir" ? f.guest_count : 1,
                      }))}
                        className="sr-only"
                      />
                      {/* Custom radio dot */}
                      <span
                        className="flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors duration-150"
                        style={{
                          borderColor: isSelected ? "var(--color-primary)" : "#cbd5e1",
                          background:  isSelected ? "var(--color-primary)" : "white",
                        }}
                      >
                        {isSelected && <span className="w-2 h-2 rounded-full bg-white block" />}
                      </span>
                      {/* Icon */}
                      <span className="flex-shrink-0 text-sm">{opt.icon}</span>
                      <span className="font-sans text-sm text-slate-700 leading-tight">{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Jumlah tamu — hanya saat hadir */}
            {form.attendance === "hadir" && (
              <div>
                <p className="font-sans text-xs tracking-widest uppercase text-slate-500 mb-2">
                  Jumlah Tamu yang Hadir <span style={{ color: "var(--color-primary)" }}>*</span>
                </p>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, guest_count: Math.max(1, f.guest_count - 1) }))}
                    disabled={form.guest_count <= 1}
                    className="w-10 h-10 rounded-full font-bold text-lg flex items-center justify-center transition-all duration-150 active:scale-90 disabled:opacity-30"
                    style={{ background: "rgba(var(--rgb-primary),0.1)", color: "var(--color-dark-mid)", border: "1px solid rgba(var(--rgb-primary),0.3)" }}
                    aria-label="Kurangi tamu"
                  >
                    −
                  </button>
                  <span className="font-heading font-bold text-2xl w-8 text-center" style={{ color: "var(--color-dark-mid)" }}>
                    {form.guest_count}
                  </span>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, guest_count: f.guest_count >= GUEST_LIMIT ? f.guest_count : f.guest_count + 1 }))}
                    disabled={form.guest_count >= GUEST_LIMIT}
                    className="w-10 h-10 rounded-full font-bold text-lg flex items-center justify-center transition-all duration-150 active:scale-90 disabled:opacity-30"
                    style={{ background: "rgba(var(--rgb-primary),0.1)", color: "var(--color-dark-mid)", border: "1px solid rgba(var(--rgb-primary),0.3)" }}
                    aria-label="Tambah tamu"
                  >
                    +
                  </button>
                  <span className="font-sans text-xs text-slate-400">orang</span>
                </div>
              </div>
            )}

            {/* Pesan ucapan */}
            <div>
              <label htmlFor="rsvp-message" className="block font-sans text-xs tracking-widest uppercase text-slate-500 mb-1.5">
                Ucapan & Doa <span style={{ color: "var(--color-primary)" }}>*</span>
              </label>

              {/* Quick chat — pilihan ucapan cepat (collapseable) */}
              <div className="mb-2">
                <button
                  type="button"
                  onClick={() => setShowQuickChat((v) => !v)}
                  className="flex items-center gap-1.5 font-sans text-xs font-semibold mb-2 transition-all active:scale-95"
                  style={{ color: "var(--color-primary)" }}
                >
                  <span
                    className="inline-block transition-transform duration-200"
                    style={{ transform: showQuickChat ? "rotate(90deg)" : "rotate(0deg)" }}
                  >▶</span>
                  {showQuickChat ? "Sembunyikan template ucapan" : "Pilih template ucapan cepat"}
                </button>
                <AnimatePresence initial={false}>
                  {showQuickChat && (
                    <motion.div
                      key="quick-chat"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="flex flex-wrap gap-2 pt-1 pb-1">
                        {[
                          { label: "🤲 Barakallah",      text: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah memberkahi kalian berdua dan menyatukan kalian dalam kebaikan. 🤲" },
                          { label: "☪️ Doa Islami",        text: "Semoga pernikahan ini menjadi ibadah yang berkah, sakinah mawaddah warahmah. Selamat menempuh hidup baru, semoga Allah meridhoi setiap langkah kalian. ☪️" },
                          { label: "🌙 Masha Allah",       text: "Masha Allah tabarakallah! Semoga rumah tangga kalian dipenuhi kebahagiaan, keberkahan, dan selalu dalam lindungan Allah SWT. 🌙" },
                          { label: "💙 Selamat",           text: "Selamat menempuh hidup baru! Semoga kalian selalu bahagia, saling mencintai, dan tumbuh bersama selamanya. 💙" },
                          { label: "🌸 Doa & Restu",       text: "Dengan sepenuh hati kami mendoakan semoga pernikahan ini membawa kebahagiaan yang abadi dan cinta yang selalu tumbuh seiring waktu. 🌸" },
                          { label: "✨ Singkat & Hangat",  text: "Selamat berbahagia! Semoga cinta kalian abadi dan rumah tangga kalian selalu dipenuhi tawa dan kebahagiaan. ✨" },
                        ].map(({ label, text }) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => {
                              setForm((f) => ({ ...f, message: text }));
                              setShowQuickChat(false);
                            }}
                            className="px-3 py-1.5 font-sans text-xs rounded-full transition-all duration-150 active:scale-95 hover:shadow-sm"
                            style={{
                              background: form.message === text
                                ? "rgba(var(--rgb-primary),0.15)"
                                : "rgba(var(--rgb-primary),0.06)",
                              border: `1px solid ${form.message === text ? "rgba(var(--rgb-primary),0.5)" : "rgba(var(--rgb-primary),0.2)"}`,
                              color: "var(--color-dark-mid)",
                            }}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <textarea
                id="rsvp-message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tuliskan doa dan ucapan terbaik Anda untuk kedua mempelai..."
                rows={4}
                maxLength={1000}
                required
                className="w-full px-4 py-3 font-sans text-sm text-slate-700 bg-white resize-none transition-colors duration-200 focus:outline-none"
                style={{ border: "1px solid rgba(var(--rgb-primary),0.25)", borderRadius: "12px" }}
                onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(var(--rgb-primary),0.15)"; }}
                onBlur={(e)  => { e.target.style.borderColor = "rgba(var(--rgb-primary),0.25)"; e.target.style.boxShadow = "none"; }}
              />
              <p className="font-sans text-slate-400 text-xs mt-1 text-right">{form.message.length}/1000</p>
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="font-sans text-sm text-red-600 text-center py-2 px-4 rounded-xl"
                  style={{ background: "rgba(220,38,38,0.06)", border: "1px solid rgba(220,38,38,0.2)" }}
                >
                  ⚠ {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Success */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-3 p-3 font-sans text-sm rounded-xl"
                  style={{ background: "rgba(22,163,74,0.06)", border: "1px solid rgba(22,163,74,0.3)", color: "#15803d" }}
                >
                  <FaCheckCircle className="text-green-500 flex-shrink-0" />
                  Ucapan Anda telah terkirim. Terima kasih! 🙏
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-sans text-sm font-semibold tracking-[0.15em] uppercase transition-all duration-200 disabled:opacity-60 active:scale-95"
              style={{
                background: loading ? "rgba(var(--rgb-primary),0.6)" : "linear-gradient(135deg, var(--color-primary) 0%, var(--color-dark-light) 100%)",
                color: "#FFFFFF",
                boxShadow: loading ? "none" : "0 4px 20px rgba(var(--rgb-primary),0.35)",
              }}
            >
              {loading
                ? <><FaSpinner className="animate-spin text-sm" /> Mengirim...</>
                : <><FaPaperPlane className="text-sm" /> Kirim Ucapan</>
              }
            </button>
          </form>
        </motion.div>

        {/* ── Daftar Ucapan ── */}
        <ScrollReveal direction="up" delay={0.15} duration={0.8} amount={0.1}>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary-light),0.40)" }} />
            <h3 className="font-heading font-semibold text-base text-center whitespace-nowrap" style={{ color: c.title }}>
              Ucapan dari Tamu
            </h3>
            <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary-light),0.40)" }} />
          </div>

          {fetching ? (
            <div className="flex justify-center py-10">
              <FaSpinner className="animate-spin text-2xl" style={{ color: "var(--color-primary)" }} />
            </div>
          ) : wishes.length === 0 ? (
            <p className="font-sans text-sm text-center py-8 italic" style={{ color: c.subtitle }}>
              Belum ada ucapan. Jadilah yang pertama! 🌸
            </p>
          ) : (
            <>
              <div className="space-y-0">
                {wishes.map((wish) => <WishCard key={wish.id} wish={wish} variant={variant} />)}
              </div>

              {/* ── Pagination ── */}
              {wishTotalPages > 1 && (
                <div className="mt-5 flex flex-col items-center gap-3">
                  <p className="font-sans text-xs" style={{ color: c.subtitle }}>
                    Halaman <strong>{wishPage}</strong> dari <strong>{wishTotalPages}</strong>
                    {" · "}{wishTotal} ucapan
                  </p>
                  <div className="flex items-center gap-1.5">
                    {/* Prev */}
                    <button
                      onClick={() => setWishPage((p) => Math.max(1, p - 1))}
                      disabled={wishPage === 1 || fetching}
                      className="w-9 h-9 flex items-center justify-center rounded-full font-sans text-xs font-semibold transition-all disabled:opacity-30 active:scale-90"
                      style={{ background: "rgba(var(--rgb-primary),0.1)", color: "var(--color-dark-mid)", border: "1px solid rgba(var(--rgb-primary),0.2)" }}
                      aria-label="Halaman sebelumnya"
                    >
                      ‹
                    </button>

                    {/* Page numbers */}
                    {Array.from({ length: wishTotalPages }, (_, i) => i + 1)
                      .filter((p) => p === 1 || p === wishTotalPages || Math.abs(p - wishPage) <= 1)
                      .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                        if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...");
                        acc.push(p);
                        return acc;
                      }, [])
                      .map((p, idx) =>
                        p === "..." ? (
                          <span key={`e-${idx}`} className="w-9 h-9 flex items-center justify-center font-sans text-xs" style={{ color: c.subtitle }}>…</span>
                        ) : (
                          <button
                            key={p}
                            onClick={() => setWishPage(p as number)}
                            disabled={fetching}
                            className="w-9 h-9 flex items-center justify-center rounded-full font-sans text-xs font-semibold transition-all active:scale-90 disabled:opacity-60"
                            style={{
                              background: wishPage === p
                                ? "linear-gradient(135deg, var(--color-primary), var(--color-dark-light))"
                                : "rgba(var(--rgb-primary),0.08)",
                              color:  wishPage === p ? "#fff" : "var(--color-dark-mid)",
                              border: wishPage === p
                                ? "none"
                                : "1px solid rgba(var(--rgb-primary),0.2)",
                            }}
                          >
                            {p}
                          </button>
                        )
                      )
                    }

                    {/* Next */}
                    <button
                      onClick={() => setWishPage((p) => Math.min(wishTotalPages, p + 1))}
                      disabled={wishPage === wishTotalPages || fetching}
                      className="w-9 h-9 flex items-center justify-center rounded-full font-sans text-xs font-semibold transition-all disabled:opacity-30 active:scale-90"
                      style={{ background: "rgba(var(--rgb-primary),0.1)", color: "var(--color-dark-mid)", border: "1px solid rgba(var(--rgb-primary),0.2)" }}
                      aria-label="Halaman berikutnya"
                    >
                      ›
                    </button>
                  </div>
                </div>
              )}

              {wishTotalPages <= 1 && (
                <p className="font-sans text-xs text-center mt-4" style={{ color: c.subtitle }}>
                  {wishTotal} ucapan telah diterima
                </p>
              )}
            </>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}




