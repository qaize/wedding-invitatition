"use client";

// components/AppreciationSection.tsx
// Ucapan Terima Kasih — section penutup sebelum footer
// Foto & teks diambil dari settings (Cloudinary)

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { type SectionVariant, SECTION_BG, SECTION_COLORS } from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

const DEFAULT_MESSAGE =
  "Atas kehadiran dan doa restu yang Bapak/Ibu/Saudara/i berikan, kami mengucapkan terima kasih. Semoga Allah SWT senantiasa melimpahkan rahmat dan berkah-Nya kepada kita semua.";

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94], delay },
  }),
};

export default function AppreciationSection({ variant = "dark" }: { variant?: SectionVariant }) {
  const c = SECTION_COLORS[variant];
  const isLight = variant === "light";

  const [sectionOrnamentKey, setSectionOrnamentKey] = useState("corner");
  const [brideNick,  setBrideNick]  = useState("Mona");
  const [groomNick,  setGroomNick]  = useState("Bana");
  const [photoUrl,   setPhotoUrl]   = useState("");
  const [message,    setMessage]    = useState(DEFAULT_MESSAGE);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        setSectionOrnamentKey(s.section_ornament || "corner");
        setBrideNick(s.bride_nickname || "Mona");
        setGroomNick(s.groom_nickname || "Bana");
        setPhotoUrl(s.appreciation_photo_url || "");
        setMessage(s.appreciation_message || DEFAULT_MESSAGE);
      })
      .catch(() => {});
  }, []);

  return (
    <section
      id="appreciation"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament(sectionOrnamentKey)} variant={variant} />

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary),0.10)" }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary),0.07)" }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary-light),0.08)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle, ${isLight ? "var(--color-dark-mid)" : "var(--color-primary-light)"} 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative max-w-2xl mx-auto text-center">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex justify-center mb-4">
            <span className="text-2xl select-none" style={{ color: c.label }}>❤</span>
          </div>
          <p className="font-sans text-xs tracking-[0.4em] uppercase mb-4" style={{ color: c.label }}>
            Penutup
          </p>
          <h2
            className="font-script mb-4"
            style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: c.titleScript }}
          >
            Terima Kasih
          </h2>
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base select-none" style={{ color: c.dividerIcon }}>❧</span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
        </motion.div>

        {/* Kartu pesan */}
        <motion.div
          variants={fadeUp}
          custom={0.15}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative px-8 py-10 md:px-14 md:py-12"
          style={{
            background:     c.cardBg,
            border:         `1px solid ${c.cardBorder}`,
            borderRadius:   "28px",
            backdropFilter: "blur(8px)",
            boxShadow:      c.cardShadow,
          }}
        >
          {/* Ornamen sudut */}
          {(["top-left", "top-right", "bottom-left", "bottom-right"] as const).map((pos) => (
            <div
              key={pos}
              className={`absolute w-8 h-8 opacity-30 ${
                pos === "top-left"     ? "top-4 left-4"    :
                pos === "top-right"    ? "top-4 right-4"   :
                pos === "bottom-left"  ? "bottom-4 left-4" : "bottom-4 right-4"
              }`}
              style={{
                borderTop:    pos.includes("top")    ? "1.5px solid var(--color-primary)" : undefined,
                borderBottom: pos.includes("bottom") ? "1.5px solid var(--color-primary)" : undefined,
                borderLeft:   pos.includes("left")   ? "1.5px solid var(--color-primary)" : undefined,
                borderRight:  pos.includes("right")  ? "1.5px solid var(--color-primary)" : undefined,
                borderRadius:
                  pos === "top-left"    ? "4px 0 0 0" :
                  pos === "top-right"   ? "0 4px 0 0" :
                  pos === "bottom-left" ? "0 0 0 4px" : "0 0 4px 0",
              }}
            />
          ))}

          {/* Bintang dekoratif atas */}
          <motion.div
            variants={fadeUp} custom={0.2}
            initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex justify-center gap-2 mb-8 select-none"
          >
            {["✦", "✦", "✦"].map((s, i) => (
              <span key={i} className="text-sm" style={{ color: "var(--color-primary)", opacity: i === 1 ? 1 : 0.45 }}>
                {s}
              </span>
            ))}
          </motion.div>

          {/* Teks ucapan */}
          <motion.p
            variants={fadeUp} custom={0.25}
            initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="font-serif leading-relaxed mb-8"
            style={{
              fontSize:   "clamp(0.95rem, 2.8vw, 1.15rem)",
              lineHeight: "2",
              color:      c.text,
              whiteSpace: "pre-line",
            }}
          >
            {message}
          </motion.p>

          {/* Foto appreciation — ditampilkan setelah teks, sebelum tanda tangan */}
          {photoUrl && (
            <motion.div
              variants={fadeUp} custom={0.3}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex justify-center my-8"
            >
              <div
                className="relative overflow-hidden"
                style={{
                  width:        "min(280px, 70vw)",
                  aspectRatio:  "1 / 1",
                  borderRadius: "50%",
                  border:       `3px solid rgba(var(--rgb-primary),0.35)`,
                  boxShadow:    `0 8px 32px rgba(var(--rgb-primary),0.20), 0 0 0 6px rgba(var(--rgb-primary),0.08)`,
                }}
              >
                <Image
                  src={photoUrl}
                  alt="Foto appreciation"
                  fill
                  className="object-cover"
                  sizes="280px"
                />
              </div>
            </motion.div>
          )}

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary),0.2)" }} />
            <span className="text-xs select-none" style={{ color: "var(--color-primary)" }}>✦</span>
            <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary),0.2)" }} />
          </div>

          {/* Tanda tangan */}
          <motion.div
            variants={fadeUp} custom={0.35}
            initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col items-center gap-1"
          >
            <p
              className="font-sans text-sm tracking-widest uppercase mb-2"
              style={{ color: c.subtitle }}
            >
              Kami Yang Berbahagia,
            </p>
            <p
              className="font-script"
              style={{
                fontSize:   "clamp(2rem, 7vw, 3rem)",
                color:      c.titleScript,
                lineHeight: 1.2,
              }}
            >
              {brideNick} &amp; {groomNick}
            </p>
          </motion.div>

          {/* Bintang dekoratif bawah */}
          <motion.div
            variants={fadeUp} custom={0.4}
            initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex justify-center gap-2 mt-8 select-none"
          >
            {["✦", "✦", "✦"].map((s, i) => (
              <span key={i} className="text-sm" style={{ color: "var(--color-primary)", opacity: i === 1 ? 1 : 0.45 }}>
                {s}
              </span>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
