"use client";

// components/LoveStorySection.tsx
// Kisah cinta — timeline — data diambil dari /api/settings

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";
import type { LoveStoryItem } from "@/lib/settings";
import { type SectionVariant, SECTION_BG, SECTION_COLORS } from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

const DEFAULT_STORY: LoveStoryItem[] = [
  { year: "2019", title: "Awal Pertemuan",    icon: "🌱", text: "Kami pertama kali bertemu di sebuah acara kampus di Padang. Sebuah percakapan singkat yang ternyata menjadi awal dari segalanya." },
  { year: "2021", title: "Menjalin Hubungan", icon: "💙", text: "Setelah saling mengenal lebih dalam, kami memutuskan untuk melangkah bersama, saling menguatkan dalam suka dan duka." },
  { year: "2025", title: "Lamaran",           icon: "💍", text: "Dengan restu kedua keluarga, kami mengikat janji dalam prosesi lamaran yang penuh haru dan kebahagiaan." },
  { year: "2026", title: "Menuju Pelaminan",  icon: "👰", text: "Kini kami siap menyempurnakan separuh agama, memohon doa restu dari keluarga dan sahabat tercinta." },
];

export default function LoveStorySection({ variant = "light" }: { variant?: SectionVariant }) {
  const [story, setStory]   = useState<LoveStoryItem[]>(DEFAULT_STORY);
  const [visible, setVisible] = useState(true);
  const c = SECTION_COLORS[variant];
  const [sectionOrnamentKey, setSectionOrnamentKey] = useState("corner");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        setVisible(s.show_section_kisah !== "0");
        if (s.love_story) {
          try { setStory(JSON.parse(s.love_story)); } catch { /* pakai default */ }
        }
      
        // Baca section_ornament
        const s2 = data.settings ?? {};
        setSectionOrnamentKey(s2.section_ornament || "corner");
      })
      .catch(() => {});
  }, []);

  if (!visible) return null;

  return (
    <section
      id="kisah"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament(sectionOrnamentKey)} variant={variant} />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-5 blur-3xl pointer-events-none" style={{ background: "var(--color-dark-mid)" }} />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "var(--color-primary)" }} />
      </div>

      <div className="relative max-w-2xl mx-auto">
        <ScrollReveal direction="up" duration={0.8} className="text-center mb-12">
          <div className="flex justify-center mb-3">
            <FaHeart className="text-xl" style={{ color: c.label }} />
          </div>
          <p className="font-sans text-xs tracking-[0.4em] uppercase mb-3" style={{ color: c.label }}>Perjalanan Kami</p>
          <h2 className="font-script mb-4" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: c.titleScript }}>
            Kisah Cinta
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base" style={{ color: c.dividerIcon }}>❧</span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
        </ScrollReveal>

        <div className="relative">
          <div
            className="absolute left-5 top-0 bottom-0 w-px"
            style={{ background: `linear-gradient(180deg, transparent, ${c.divider}, transparent)` }}
          />
          <div className="space-y-8">
            {story.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? 40 : -40, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative pl-16"
              >
                <div
                  className="absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center text-base"
                  style={{ background: "var(--gradient-primary)", border: "2px solid var(--color-primary-light)", boxShadow: "0 2px 12px var(--color-glow)" }}
                >
                  <span>{item.icon}</span>
                </div>
                <div
                  className="p-5"
                  style={{
                    background:   c.cardBg,
                    borderRadius: "24px",
                    border:       `1px solid ${c.cardBorder}`,
                    boxShadow:    c.cardShadow,
                  }}
                >
                  <p className="font-sans text-xs tracking-widest uppercase mb-1" style={{ color: c.label }}>{item.year}</p>
                  <h3 className="font-heading font-semibold text-lg mb-2" style={{ color: c.title }}>{item.title}</h3>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: c.text }}>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}



