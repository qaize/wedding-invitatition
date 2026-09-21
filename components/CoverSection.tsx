"use client";

// components/CoverSection.tsx
// Hero / Cover Section — tampilan awal undangan (full screen)
// Menampilkan nama tamu dari ?to= URL parameter
// Tema: Soft Blue Elegance

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import FlowerOrnament from "./FlowerOrnament";
import BloomingFlowers from "./BloomingFlowers";
import FloatingPetals from "./FloatingPetals";

interface CoverSectionProps {
  onOpen: () => void; // dipanggil saat tamu klik "Buka Undangan"
}

export default function CoverSection({ onOpen }: CoverSectionProps) {
  const searchParams = useSearchParams();
  const [guestName, setGuestName] = useState<string>("");
  const [visible, setVisible]     = useState(true);
  const [brideNick,  setBrideNick]  = useState("Mona");
  const [groomNick,  setGroomNick]  = useState("Bana");
  const [weddingDate, setWeddingDate] = useState("Jum'at, 11 Desember 2026");

  useEffect(() => {
    const to = searchParams.get("to");
    setGuestName(to ? decodeURIComponent(to) : "");
  }, [searchParams]);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s = data.settings ?? {};
        if (s.bride_nickname) setBrideNick(s.bride_nickname);
        if (s.groom_nickname) setGroomNick(s.groom_nickname);
        if (s.wedding_day && s.wedding_date) setWeddingDate(`${s.wedding_day}, ${s.wedding_date}`);
      })
      .catch(() => {});
  }, []);

  const handleOpen = () => {
    setVisible(false);
    // onOpen dipanggil via onExitComplete di AnimatePresence — tunggu exit selesai dulu
  };

  return (
    <AnimatePresence onExitComplete={onOpen}>
      {visible && (
        <motion.div
          key="cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          style={{
            background: "linear-gradient(160deg, #0F2340 0%, #1A3A5C 55%, #2C5282 100%)",
          }}
        >
          {/* Ornamen latar — lingkaran biru blur */}
          <div className="absolute top-[-80px] left-[-80px] w-72 h-72 rounded-full bg-blue-400/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-60px] right-[-60px] w-80 h-80 rounded-full bg-blue-400/10 blur-3xl pointer-events-none" />

          {/* Bunga mekar + berputar di background cover */}
          <BloomingFlowers count={12} />

          {/* Kelopak jatuh — sama seperti di konten */}
          <FloatingPetals count={20} mode="absolute" />

          {/* Ornamen bunga SVG di 4 sudut */}
          <FlowerOrnament position="top-left"     size="lg" variant="gold"    animate={false} />
          <FlowerOrnament position="top-right"    size="lg" variant="gold"    animate={false} />
          <FlowerOrnament position="bottom-left"  size="lg" variant="gold"    animate={false} />
          <FlowerOrnament position="bottom-right" size="lg" variant="gold"    animate={false} />

          {/* Border ornamen tengah */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1.2, ease: "easeOut" }}
            className="relative flex flex-col items-center px-8 py-10 mx-6"
            style={{
              border: "1px solid rgba(74,144,217,0.4)",
              boxShadow: "0 0 60px rgba(74,144,217,0.15), inset 0 0 40px rgba(15,35,64,0.3)",
              borderRadius: "16px",
              maxWidth: "420px",
              width: "100%",
            }}
          >
            {/* Sudut dekorasi box */}
            <span className="absolute -top-2 -left-2 text-blue-300 text-lg">✦</span>
            <span className="absolute -top-2 -right-2 text-blue-300 text-lg">✦</span>
            <span className="absolute -bottom-2 -left-2 text-blue-300 text-lg">✦</span>
            <span className="absolute -bottom-2 -right-2 text-blue-300 text-lg">✦</span>

            {/* Bismillah */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-blue-300/80 text-sm font-sans tracking-[0.25em] uppercase mb-4"
            >
              بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ
            </motion.p>

            {/* Garis pemisah biru */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="w-24 h-px bg-blue-400/60 mb-6"
            />

            {/* "The Wedding Of" */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="font-sans text-blue-100/70 text-xs tracking-[0.35em] uppercase mb-3"
            >
              The Wedding Of
            </motion.p>

            {/* Nama Mempelai */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 1 }}
              className="font-script text-blue-300 leading-tight text-center"
              style={{ fontSize: "clamp(3rem, 12vw, 5rem)" }}
            >
              {brideNick}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="font-serif text-blue-100/60 text-lg my-1 tracking-widest"
            >
              &amp;
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 1 }}
              className="font-script text-blue-300 leading-tight text-center"
              style={{ fontSize: "clamp(3rem, 12vw, 5rem)" }}
            >
              {groomNick}
            </motion.h1>

            {/* Garis pemisah */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="w-24 h-px bg-blue-400/60 mt-5 mb-5"
            />

            {/* Tanggal */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7, duration: 0.8 }}
              className="font-sans text-blue-100/60 text-xs tracking-[0.25em] uppercase text-center"
            >
              {weddingDate}
            </motion.p>
          </motion.div>

          {/* Sapaan tamu */}
          {guestName && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              className="mt-8 px-8 text-center max-w-sm"
            >
              <p className="font-sans text-blue-100/50 text-xs tracking-widest uppercase mb-1">
                Kepada Yth.
              </p>
              <p className="font-serif text-blue-300 text-lg leading-snug">
                Bapak / Ibu / Saudara/i
              </p>
              <p className="font-heading text-blue-200 text-xl font-semibold mt-1">
                {guestName}
              </p>
            </motion.div>
          )}

          {/* Tombol Buka Undangan */}
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.8 }}
            whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(74,144,217,0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={handleOpen}
            className="mt-10 px-10 py-3 font-sans text-sm tracking-[0.2em] uppercase transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #4A90D9 0%, #7DB8E8 50%, #4A90D9 100%)",
              color: "white",
              border: "none",
              borderRadius: "99px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(74,144,217,0.35)",
            }}
          >
            ✦ Buka Undangan ✦
          </motion.button>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="absolute bottom-8 flex flex-col items-center gap-1"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="text-blue-300/40 text-xl"
            >
              ❧
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
