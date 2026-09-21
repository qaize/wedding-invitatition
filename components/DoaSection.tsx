"use client";

// components/DoaSection.tsx
// Doa untuk Mempelai Baru — Soft Blue Elegance
// Sumber: HR. Ahmad, Abu Dawud, At-Tirmidzi, An-Nasa'i, Ibnu Majah, Ibnu Hibban (sahih)

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { type SectionVariant, SECTION_BG, SECTION_COLORS } from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay },
  }),
};

export default function DoaSection({ variant = "light" }: { variant?: SectionVariant }) {
  const c = SECTION_COLORS[variant];
  const [sectionOrnamentKey, setSectionOrnamentKey] = useState("corner");
  const isLight = variant === "light";

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        setSectionOrnamentKey((data.settings?.section_ornament) || "corner");
      })
      .catch(() => {});
  }, []);
  return (
    <section
      id="doa"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament(sectionOrnamentKey)} variant={variant} />
      {/* Background ornamen */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-3xl" style={{ background: "rgba(var(--rgb-primary),0.08)" }} />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full blur-3xl" style={{ background: "rgba(var(--rgb-primary),0.06)" }} />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full blur-3xl" style={{ background: "rgba(var(--rgb-primary-light),0.08)" }} />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle, ${isLight ? "var(--color-dark-mid)" : "var(--color-primary-light)"} 1px, transparent 1px)`,
            backgroundSize:  "32px 32px",
          }}
        />
      </div>

      <div className="relative max-w-2xl mx-auto text-center">

        {/* Label atas */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex justify-center mb-4">
            <span className="text-2xl" style={{ color: c.label }}>☽</span>
          </div>
          <p className="font-sans text-xs tracking-[0.4em] uppercase mb-4" style={{ color: c.label }}>
            Doa untuk Mempelai
          </p>
          <h2
            className="font-script mb-4"
            style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: c.titleScript }}
          >
            Barakallah
          </h2>
          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base" style={{ color: c.dividerIcon }}>❧</span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
        </motion.div>

        {/* Kartu Doa */}
        <motion.div
          variants={fadeUp}
          custom={0.15}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative px-8 py-10 md:px-14 md:py-12"
          style={{
            background:    c.cardBg,
            border:        `1px solid ${c.cardBorder}`,
            borderRadius:  "28px",
            backdropFilter: "blur(8px)",
            boxShadow:     c.cardShadow,
          }}
        >
          {/* Ornamen sudut */}
          {(["top-left","top-right","bottom-left","bottom-right"] as const).map((pos) => (
            <div
              key={pos}
              className={`absolute w-8 h-8 opacity-30 ${
                pos === "top-left"     ? "top-4 left-4"     :
                pos === "top-right"    ? "top-4 right-4"    :
                pos === "bottom-left"  ? "bottom-4 left-4"  : "bottom-4 right-4"
              }`}
              style={{
                borderTop:    pos.includes("top")    ? "1.5px solid var(--color-primary)" : undefined,
                borderBottom: pos.includes("bottom") ? "1.5px solid var(--color-primary)" : undefined,
                borderLeft:   pos.includes("left")   ? "1.5px solid var(--color-primary)" : undefined,
                borderRight:  pos.includes("right")  ? "1.5px solid var(--color-primary)" : undefined,
                borderRadius: pos === "top-left"    ? "4px 0 0 0" :
                              pos === "top-right"   ? "0 4px 0 0" :
                              pos === "bottom-left" ? "0 0 0 4px" : "0 0 4px 0",
              }}
            />
          ))}

          {/* Teks Arab */}
          <motion.p
            variants={fadeUp}
            custom={0.25}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="font-serif leading-loose mb-8"
            style={{
              fontSize:      "clamp(1.5rem, 5vw, 2.2rem)",
              direction:     "rtl",
              fontFamily:    "'Scheherazade New', serif",
              wordSpacing:   "0px",
              letterSpacing: "0.02em",
              color:         c.title,
            }}
          >
            بَارَكَ اللهُ لَكُماَ وَبَارَكَ عَلَيْكُماَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </motion.p>

          {/* Garis pemisah */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary),0.2)" }} />
            <span className="text-xs" style={{ color: "var(--color-primary)" }}>✦</span>
            <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary),0.2)" }} />
          </div>

          {/* Tulisan Latin */}
          <motion.p
            variants={fadeUp}
            custom={0.35}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="font-serif italic mb-6"
            style={{
              fontSize:      "clamp(0.95rem, 3vw, 1.2rem)",
              letterSpacing: "0.06em",
              lineHeight:    "1.9",
              color:         isLight ? "var(--color-primary-dark)" : "var(--color-primary-light)",
            }}
          >
            Baarakallaahu lakumaa wa baaraka &apos;alaikumaa<br />
            wa jama&apos;a baynakumaa fii khair
          </motion.p>

          {/* Garis pemisah */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary),0.2)" }} />
            <span className="text-xs" style={{ color: "var(--color-primary)" }}>✦</span>
            <div className="h-px flex-1" style={{ background: "rgba(var(--rgb-primary),0.2)" }} />
          </div>

          {/* Terjemahan */}
          <motion.p
            variants={fadeUp}
            custom={0.45}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="font-sans leading-relaxed"
            style={{
              fontSize:   "clamp(0.85rem, 2.5vw, 1rem)",
              lineHeight: "1.9",
              color:      c.text,
            }}
          >
            &ldquo;Semoga Allah memberkahi kalian berdua,<br />
            melimpahkan berkah atas kalian,<br />
            dan menghimpun kalian berdua dalam kebaikan.&rdquo;
          </motion.p>
        </motion.div>

        {/* Sumber hadis */}
        <motion.p
          variants={fadeUp}
          custom={0.55}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="font-sans text-xs mt-6 tracking-wider"
          style={{ color: c.ornament }}
        >
          HR. Ahmad &middot; Abu Dawud &middot; At-Tirmidzi &middot; Ibnu Majah — Hadis Sahih
        </motion.p>

      </div>
    </section>
  );
}



