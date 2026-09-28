"use client";

// components/WeddingIntro.tsx
// Layar transisi elegan saat "Buka Undangan" diklik
// Background: foto penutup (appreciation_photo_url) dari settings

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WeddingIntroProps {
  brideName:   string;
  groomName:   string;
  brideTribe:  string;
  groomTribe:  string;
  hashtag?:    string;
  bgPhotoUrl?: string;
  onDone:      () => void;
}

// ─── Ornamen garis dekoratif ─────────────────────────────────────────────────
function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 w-full my-3">
      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        className="h-px flex-1 max-w-[60px]"
        style={{ background: "linear-gradient(to right, transparent, rgba(184,217,240,0.7))" }}
      />
      <motion.span
        initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        className="text-xs"
        style={{ color: "rgba(var(--rgb-primary-light),0.70)" }}
      >
        ✦
      </motion.span>
      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        className="h-px flex-1 max-w-[60px]"
        style={{ background: "linear-gradient(to left, transparent, rgba(184,217,240,0.7))" }}
      />
    </div>
  );
}

// ─── Komponen utama ──────────────────────────────────────────────────────────
export default function WeddingIntro({
  brideName, groomName, brideTribe, groomTribe, hashtag, bgPhotoUrl, onDone,
}: WeddingIntroProps) {
  const [visible, setVisible] = useState(true);

  // Auto-dismiss setelah 4.2 detik
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 4200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="wedding-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
          style={{ background: "var(--gradient-dark)" }}
        >
          {/* ── Background gelap solid ── */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "var(--gradient-dark)" }}
          />

          {/* ── Partikel cahaya melayang ── */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width:      i % 3 === 0 ? 6 : i % 3 === 1 ? 4 : 3,
                  height:     i % 3 === 0 ? 6 : i % 3 === 1 ? 4 : 3,
                  left:       `${8 + (i * 7.5) % 84}%`,
                  top:        `${10 + (i * 11) % 80}%`,
                  background: "rgba(var(--rgb-primary-light),0.70)",
                  boxShadow:  "0 0 8px 2px rgba(var(--rgb-primary-light),0.50)",
                }}
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: [0, 0.8, 0], y: [-10, -40 - (i % 4) * 20] }}
                transition={{
                  delay:       0.3 + i * 0.18,
                  duration:    2.5 + (i % 3) * 0.8,
                  ease:        "easeOut",
                  repeat:      Infinity,
                  repeatDelay: i * 0.3,
                }}
              />
            ))}
          </div>

          {/* ── Konten teks ── */}
          <div
            className="relative z-10 flex flex-col items-center px-10 text-center select-none"
            style={{ maxWidth: 420 }}
          >
            {/* Label atas */}
            <motion.p
              initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-sans text-xs tracking-[0.35em] uppercase mb-6"
              style={{ color: "rgba(var(--rgb-primary-light),0.65)" }}
            >
              Bersatunya Dua Budaya
            </motion.p>

            {/* Nama mempelai wanita */}
            <motion.div
              initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            >
              <span
                className="font-script leading-none"
                style={{
                  color:    "color-mix(in srgb, var(--color-primary-light) 70%, white)",
                  fontSize: "clamp(2.2rem, 10vw, 3.8rem)",
                }}
              >
                {brideName}
              </span>
            </motion.div>

            <Divider />

            {/* Foto di tengah — proporsional, bukan full screen */}
            {bgPhotoUrl && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.85, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="my-2"
              >
                <div
                  style={{
                    width:        "clamp(120px, 38vw, 200px)",
                    height:       "clamp(120px, 38vw, 200px)",
                    borderRadius: "50%",
                    overflow:     "hidden",
                    border:       "2px solid rgba(var(--rgb-primary-light),0.45)",
                    boxShadow:    "0 0 0 5px rgba(var(--rgb-primary-light),0.10), 0 8px 32px rgba(0,0,0,0.45)",
                    backgroundImage:    `url('${bgPhotoUrl}')`,
                    backgroundSize:     "cover",
                    backgroundPosition: "center",
                  }}
                />
              </motion.div>
            )}

            {/* Simbol & — hanya tampil jika tidak ada foto */}
            {!bgPhotoUrl && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.6, ease: "backOut" }}
                className="my-2"
              >
                <span
                  className="font-script"
                  style={{
                    color:    "rgba(var(--rgb-primary-light),0.85)",
                    fontSize: "clamp(1.8rem, 7vw, 2.8rem)",
                  }}
                >
                  &amp;
                </span>
              </motion.div>
            )}

            <Divider />

            {/* Nama mempelai pria */}
            <motion.div
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
            >
              <span
                className="font-script leading-none"
                style={{
                  color:    "color-mix(in srgb, var(--color-primary-light) 70%, white)",
                  fontSize: "clamp(2.2rem, 10vw, 3.8rem)",
                }}
              >
                {groomName}
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.7 }}
              className="font-serif text-xs italic mt-8 tracking-wide"
              style={{ color: "rgba(var(--rgb-primary-light),0.50)" }}
            >
              Dua hati, dua budaya, satu ikatan
            </motion.p>

            {/* Hashtag */}
            {hashtag && (
              <motion.p
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.6, ease: "easeOut" }}
                className="font-sans text-sm tracking-[0.25em] mt-3"
                style={{ color: "rgba(var(--rgb-primary-light),0.65)" }}
              >
                {hashtag}
              </motion.p>
            )}

            {/* Progress bar */}
            <motion.div
              className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 h-0.5 rounded-full"
              style={{ background: "rgba(var(--rgb-primary-light),0.45)", width: 80 }}
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 2.8, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
