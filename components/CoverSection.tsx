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
import { getOrnamentStyle } from "@/lib/template-options";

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
  const [ornamentKey, setOrnamentKey] = useState("classic");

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
        if (s.ornament_style) setOrnamentKey(s.ornament_style);
      })
      .catch(() => {});
  }, []);

  // Visitor tracker — fire saat cover pertama kali muncul
  useEffect(() => {
    fetch("/api/visitor", { method: "POST" }).catch(() => {});
  }, []);

  const ornamentCfg = getOrnamentStyle(ornamentKey);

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
          className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden"
          style={{ background: "var(--gradient-dark)" }}
        >
          {/* Wrapper flex — min-height penuh layar, konten terpusat */}
          <div className="min-h-full flex flex-col items-center justify-center py-10 px-4 relative">

          {/* Ornamen latar */}
          <div className="absolute top-[-80px] left-[-80px] w-72 h-72 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(var(--rgb-primary),0.10)" }} />
          <div className="absolute bottom-[-60px] right-[-60px] w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(var(--rgb-primary),0.10)" }} />

          {/* Bunga mekar + berputar di background cover — sesuai ornament_style */}
          {ornamentCfg.showBloomingFlowers && (
            <BloomingFlowers count={ornamentCfg.bloomingCount} />
          )}

          {/* Kelopak jatuh di cover */}
          <FloatingPetals count={20} mode="absolute" />

          {/* Ornamen bunga SVG di 4 sudut — sesuai ornament_style */}
          {ornamentCfg.showFlowerOrnament && (
            <>
              <FlowerOrnament position="top-left"     size="lg" variant="gold"    animate={false} />
              <FlowerOrnament position="top-right"    size="lg" variant="gold"    animate={false} />
              <FlowerOrnament position="bottom-left"  size="lg" variant="gold"    animate={false} />
              <FlowerOrnament position="bottom-right" size="lg" variant="gold"    animate={false} />
            </>
          )}

          {/* Border ornamen tengah */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1.2, ease: "easeOut" }}
            className="relative flex flex-col items-center px-6 py-7 mx-2 w-full"
            style={{
              border: "1px solid var(--color-glow)",
              boxShadow: "0 0 60px var(--color-glow-soft), inset 0 0 40px rgba(var(--rgb-dark),0.3)",
              borderRadius: "16px",
              maxWidth: "420px",
            }}
          >
            {/* Sudut dekorasi box */}
            <span className="absolute -top-2 -left-2 text-lg" style={{ color: "var(--color-primary-light)" }}>✦</span>
            <span className="absolute -top-2 -right-2 text-lg" style={{ color: "var(--color-primary-light)" }}>✦</span>
            <span className="absolute -bottom-2 -left-2 text-lg" style={{ color: "var(--color-primary-light)" }}>✦</span>
            <span className="absolute -bottom-2 -right-2 text-lg" style={{ color: "var(--color-primary-light)" }}>✦</span>

            {/* Bismillah */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              style={{
                fontFamily:    "'Scheherazade New', serif",
                fontSize:      "clamp(1.1rem, 3.5vw, 1.5rem)",
                direction:     "rtl",
                wordSpacing:   "0px",
                letterSpacing: "0px",
                color:         "rgba(var(--rgb-primary-light),0.90)",
                marginBottom:  "1rem",
              }}
            >
              بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ
            </motion.p>

            {/* Garis pemisah biru */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="w-24 h-px mb-6" style={{ background: "rgba(var(--rgb-primary),0.60)" }}
            />

            {/* "The Wedding Of" */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="font-sans text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "rgba(var(--rgb-primary-light),0.70)" }}
            >
              The Wedding Of
            </motion.p>

            {/* Nama Mempelai */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 1 }}
              className="font-script leading-tight text-center"
              style={{ color: "var(--color-primary-light)", fontSize: "clamp(2.6rem, 10vw, 4rem)" }}
            >
              {brideNick}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="font-serif text-base my-0.5 tracking-widest" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}
            >
              &amp;
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 1 }}
              className="font-script leading-tight text-center"
              style={{ color: "var(--color-primary-light)", fontSize: "clamp(2.6rem, 10vw, 4rem)" }}
            >
              {groomNick}
            </motion.h1>

            {/* Garis pemisah */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="w-24 h-px mt-3 mb-3" style={{ background: "rgba(var(--rgb-primary),0.60)" }}
            />

            {/* Tanggal */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7, duration: 0.8 }}
              className="font-sans text-xs tracking-[0.25em] uppercase text-center" style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}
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
              <p className="font-sans text-xs tracking-widest uppercase mb-1" style={{ color: "rgba(var(--rgb-primary-light),0.50)" }}>
                Kepada Yth.
              </p>
              <p className="font-serif text-lg leading-snug" style={{ color: "var(--color-primary-light)" }}>
                Bapak / Ibu / Saudara/i
              </p>
              <p className="font-heading text-xl font-semibold mt-1" style={{ color: "color-mix(in srgb, var(--color-primary-light) 70%, white)" }}>
                {guestName}
              </p>
            </motion.div>
          )}

          {/* Tombol Buka Undangan */}
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.8 }}
            whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(var(--rgb-primary),0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={handleOpen}
            className="mt-6 px-10 py-3 font-sans text-sm tracking-[0.2em] uppercase transition-all duration-300"
            style={{
              background: "var(--gradient-primary)",
              color: "white",
              border: "none",
              borderRadius: "99px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              cursor: "pointer",
              boxShadow: "0 4px 20px var(--color-glow)",
            }}
          >
            ✦ Buka Undangan ✦
          </motion.button>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="mt-6 flex flex-col items-center gap-1"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="text-xl" style={{ color: "rgba(var(--rgb-primary-light),0.40)" }}
            >
              ❧
            </motion.div>
          </motion.div>

          </div>{/* end min-h-full wrapper */}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

