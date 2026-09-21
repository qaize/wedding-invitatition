"use client";

// components/WeddingIntro.tsx
// Layar transisi elegan saat "Buka Undangan" diklik
// Menampilkan suku masing-masing mempelai dengan animasi masuk-keluar

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WeddingIntroProps {
  brideName:  string;   // nama panggilan mempelai wanita
  groomName:  string;   // nama panggilan mempelai pria
  brideTribe: string;   // suku mempelai wanita, mis. "Minang"
  groomTribe: string;   // suku mempelai pria, mis. "Sasak"
  onDone:     () => void; // dipanggil setelah animasi selesai
}

// Ornamen garis dekoratif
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
        className="text-xs" style={{ color: "rgba(var(--rgb-primary-light),0.70)" }}
      >✦</motion.span>
      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        className="h-px flex-1 max-w-[60px]"
        style={{ background: "linear-gradient(to left, transparent, rgba(184,217,240,0.7))" }}
      />
    </div>
  );
}

export default function WeddingIntro({
  brideName,
  groomName,
  brideTribe,
  groomTribe,
  onDone,
}: WeddingIntroProps) {
  const [visible, setVisible] = useState(true);

  // Auto-dismiss setelah 3.2 detik
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 3200);
    return () => clearTimeout(t);
  }, []);

  // Panggil onDone setelah exit animation selesai
  const handleExitComplete = () => onDone();

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          key="wedding-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
          style={{
            background: "var(--gradient-dark)",
          }}
        >
          {/* Glow background kiri & kanan */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, var(--color-glow-soft) 0%, transparent 70%)", filter: "blur(40px)" }} />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, var(--color-glow-soft) 0%, transparent 70%)", filter: "blur(40px)" }} />

          {/* Konten utama */}
          <div className="relative flex flex-col items-center px-10 text-center select-none"
            style={{ maxWidth: 420 }}>

            {/* Label atas */}
            <motion.p
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-sans text-xs tracking-[0.35em] uppercase mb-6" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}
            >
              Bersatunya Dua Budaya
            </motion.p>

            {/* Baris mempelai wanita */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <span
                className="font-script leading-none"
                style={{ color: "color-mix(in srgb, var(--color-primary-light) 70%, white)", fontSize: "clamp(2.2rem, 10vw, 3.8rem)" }}
              >
                {brideName}
              </span>
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="font-sans text-xs tracking-[0.3em] uppercase mt-1"
                style={{ color: "rgba(var(--rgb-primary-light),0.70)" }}
              >
                Suku {brideTribe}
              </motion.span>
            </motion.div>

            <Divider />

            {/* Simbol & */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.6, ease: "backOut" }}
              className="my-2"
            >
              <span
                className="font-script"
                style={{ color: "rgba(var(--rgb-primary),0.80)", fontSize: "clamp(1.8rem, 7vw, 2.8rem)" }}
              >
                &amp;
              </span>
            </motion.div>

            <Divider />

            {/* Baris mempelai pria */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <span
                className="font-script leading-none"
                style={{ color: "color-mix(in srgb, var(--color-primary-light) 70%, white)", fontSize: "clamp(2.2rem, 10vw, 3.8rem)" }}
              >
                {groomName}
              </span>
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="font-sans text-xs tracking-[0.3em] uppercase mt-1"
                style={{ color: "rgba(var(--rgb-primary-light),0.70)" }}
              >
                Suku {groomTribe}
              </motion.span>
            </motion.div>

            {/* Label bawah */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.7 }}
              className="font-serif text-xs italic mt-8 tracking-wide" style={{ color: "rgba(var(--rgb-primary-light),0.30)" }}
            >
              Dua hati, dua budaya, satu ikatan
            </motion.p>

            {/* Progress bar tipis di bawah */}
            <motion.div
              className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 h-0.5 rounded-full"
              style={{ background: "rgba(var(--rgb-primary),0.5)", width: 80 }}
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

