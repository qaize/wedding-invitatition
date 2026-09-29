"use client";

// components/AdabWalimahSection.tsx
// Adab Walimah — tampil setelah section penutup/appreciation, sebelum footer

import { motion } from "framer-motion";
import { type SectionVariant, SECTION_BG, SECTION_COLORS } from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";
import { useEffect, useState } from "react";

const ADAB_ITEMS = [
  { number: "01", text: "Memakai pakaian yang sopan dan menutup aurat" },
  { number: "02", text: "Dilarang mengambil foto tanpa izin" },
  { number: "03", text: "Memperhatikan waktu sholat" },
  { number: "04", text: "Tidak Ikhtilat" },
  { number: "05", text: "Mendoakan kedua mempelai" },
  { number: "06", text: "Memperhatikan adab makan" },
];

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay },
  }),
};

export default function AdabWalimahSection({ variant = "dark" }: { variant?: SectionVariant }) {
  const c = SECTION_COLORS[variant];
  const [sectionOrnamentKey, setSectionOrnamentKey] = useState("corner");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        setSectionOrnamentKey(s.section_ornament || "corner");
      })
      .catch(() => {});
  }, []);

  return (
    <section
      id="adab"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament(sectionOrnamentKey)} variant={variant} />

      {/* Background blob */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary),0.06)" }}
        />
      </div>

      <div className="relative max-w-xl mx-auto">

        {/* Header */}
        <motion.div
          variants={fadeUp} custom={0}
          initial="hidden" whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12"
        >
          <p className="font-sans text-xs tracking-[0.4em] uppercase mb-3" style={{ color: c.label }}>
            Tata Cara
          </p>
          <h2
            className="font-script mb-4"
            style={{ fontSize: "clamp(2.2rem, 7vw, 3.5rem)", color: c.titleScript }}
          >
            Adab Walimah
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base select-none" style={{ color: c.dividerIcon }}>❧</span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
          <p
            className="font-serif text-sm italic leading-relaxed max-w-sm mx-auto"
            style={{ color: c.subtitle }}
          >
            Ada hal-hal yang perlu diperhatikan dalam adab seorang muslim
            ketika menghadiri walimah:
          </p>
        </motion.div>

        {/* List item — full width, satu per baris */}
        <div className="space-y-3">
          {ADAB_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={0.1 + i * 0.07}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex items-center gap-4 px-5 py-4 rounded-2xl"
              style={{
                background:     c.cardBg,
                border:         `1px solid ${c.cardBorder}`,
                backdropFilter: "blur(6px)",
              }}
            >
              {/* Nomor elegan */}
              <span
                className="font-sans font-light flex-shrink-0 leading-none"
                style={{
                  fontSize:    "1.5rem",
                  color:       c.label,
                  opacity:     0.5,
                  fontVariantNumeric: "tabular-nums",
                  letterSpacing: "0.02em",
                }}
              >
                {item.number}
              </span>

              {/* Garis vertikal tipis */}
              <div
                className="w-px self-stretch flex-shrink-0"
                style={{ background: c.divider, opacity: 0.6 }}
              />

              {/* Teks */}
              <p
                className="font-serif text-sm leading-relaxed"
                style={{ color: c.text }}
              >
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Penutup ornamen */}
        <motion.div
          variants={fadeUp} custom={0.7}
          initial="hidden" whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex items-center justify-center gap-3 mt-10"
        >
          <div className="h-px w-12" style={{ background: c.divider }} />
          <span className="text-xs select-none" style={{ color: c.dividerIcon }}>✦</span>
          <div className="h-px w-12" style={{ background: c.divider }} />
        </motion.div>

      </div>
    </section>
  );
}
