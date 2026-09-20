"use client";

// components/LoveStorySection.tsx
// Kisah cinta — timeline — data diambil dari /api/settings

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";
import type { LoveStoryItem } from "@/lib/settings";

const DEFAULT_STORY: LoveStoryItem[] = [
  { year: "2019", title: "Awal Pertemuan",    icon: "🌱", text: "Kami pertama kali bertemu di sebuah acara kampus di Padang. Sebuah percakapan singkat yang ternyata menjadi awal dari segalanya." },
  { year: "2021", title: "Menjalin Hubungan", icon: "💙", text: "Setelah saling mengenal lebih dalam, kami memutuskan untuk melangkah bersama, saling menguatkan dalam suka dan duka." },
  { year: "2025", title: "Lamaran",           icon: "💍", text: "Dengan restu kedua keluarga, kami mengikat janji dalam prosesi lamaran yang penuh haru dan kebahagiaan." },
  { year: "2026", title: "Menuju Pelaminan",  icon: "👰", text: "Kini kami siap menyempurnakan separuh agama, memohon doa restu dari keluarga dan sahabat tercinta." },
];

export default function LoveStorySection() {
  const [story, setStory]   = useState<LoveStoryItem[]>(DEFAULT_STORY);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        // Visibilitas section
        setVisible(s.show_section_kisah !== "0");
        // Love story items
        if (s.love_story) {
          try { setStory(JSON.parse(s.love_story)); } catch { /* pakai default */ }
        }
      })
      .catch(() => {});
  }, []);

  if (!visible) return null;

  return (
    <section
      id="kisah"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F0F7FF 0%, #E8F4FD 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#1A3A5C]/5 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#4A90D9]/10 blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto">
        <ScrollReveal direction="up" duration={0.8} className="text-center mb-12">
          <div className="flex justify-center mb-3">
            <FaHeart className="text-[#4A90D9] text-xl" />
          </div>
          <p className="font-sans text-[#4A90D9] text-xs tracking-[0.4em] uppercase mb-3">Perjalanan Kami</p>
          <h2 className="font-script text-[#1A3A5C] mb-4" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)" }}>
            Kisah Cinta
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: "#7DB8E8" }} />
            <span className="text-[#4A90D9] text-base">❧</span>
            <div className="h-px w-16" style={{ background: "#7DB8E8" }} />
          </div>
        </ScrollReveal>

        <div className="relative">
          <div
            className="absolute left-5 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(180deg, transparent, rgba(125,184,232,0.6), transparent)" }}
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
                  style={{ background: "linear-gradient(135deg, #4A90D9, #2C5282)", border: "2px solid #B8D9F0", boxShadow: "0 2px 12px rgba(74,144,217,0.3)" }}
                >
                  <span>{item.icon}</span>
                </div>
                <div
                  className="p-5"
                  style={{ background: "white", borderRadius: "24px", border: "1px solid rgba(74,144,217,0.15)", boxShadow: "0 4px 20px rgba(74,144,217,0.1)" }}
                >
                  <p className="font-sans text-xs tracking-widest uppercase mb-1" style={{ color: "#4A90D9" }}>{item.year}</p>
                  <h3 className="font-heading font-semibold text-lg mb-2" style={{ color: "#1A3A5C" }}>{item.title}</h3>
                  <p className="font-sans text-gray-600 text-sm leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
