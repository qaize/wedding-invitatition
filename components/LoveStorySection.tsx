"use client";

// components/LoveStorySection.tsx
// Kisah cinta / perjalanan hubungan kedua mempelai (timeline) — Soft Blue Elegance

import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

// ──────────────────────────────────────────────
// Data kisah cinta — sesuaikan di sini
// ──────────────────────────────────────────────
const STORY = [
  {
    year: "2019",
    title: "Awal Pertemuan",
    text: "Kami pertama kali bertemu di sebuah acara kampus di Padang. Sebuah percakapan singkat yang ternyata menjadi awal dari segalanya.",
    icon: "🌱",
  },
  {
    year: "2021",
    title: "Menjalin Hubungan",
    text: "Setelah saling mengenal lebih dalam, kami memutuskan untuk melangkah bersama, saling menguatkan dalam suka dan duka.",
    icon: "💙",
  },
  {
    year: "2025",
    title: "Lamaran",
    text: "Dengan restu kedua keluarga, kami mengikat janji dalam prosesi lamaran yang penuh haru dan kebahagiaan.",
    icon: "💍",
  },
  {
    year: "2026",
    title: "Menuju Pelaminan",
    text: "Kini kami siap menyempurnakan separuh agama, memohon doa restu dari keluarga dan sahabat tercinta.",
    icon: "👰",
  },
] as const;
// ──────────────────────────────────────────────

export default function LoveStorySection() {
  return (
    <section
      id="kisah"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F0F7FF 0%, #E8F4FD 100%)" }}
    >
      {/* Background ornamen */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#1A3A5C]/5 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#4A90D9]/10 blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-3">
            <FaHeart className="text-[#4A90D9] text-xl" />
          </div>
          <p className="font-sans text-[#4A90D9] text-xs tracking-[0.4em] uppercase mb-3">
            Perjalanan Kami
          </p>
          <h2
            className="font-script text-[#1A3A5C] mb-4"
            style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)" }}
          >
            Kisah Cinta
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: "#7DB8E8" }} />
            <span className="text-[#4A90D9] text-base">❧</span>
            <div className="h-px w-16" style={{ background: "#7DB8E8" }} />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Garis vertikal timeline — biru muda */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(180deg, transparent, rgba(125,184,232,0.6), transparent)",
            }}
          />

          <div className="space-y-8">
            {STORY.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-16"
              >
                {/* Node ikon — biru gradient, border biru muda */}
                <div
                  className="absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center text-base"
                  style={{
                    background: "linear-gradient(135deg, #4A90D9, #2C5282)",
                    border: "2px solid #B8D9F0",
                    boxShadow: "0 2px 12px rgba(74,144,217,0.3)",
                  }}
                >
                  <span>{item.icon}</span>
                </div>

                {/* Card putih melengkung, shadow biru */}
                <div
                  className="p-5"
                  style={{
                    background: "white",
                    borderRadius: "24px",
                    border: "1px solid rgba(74,144,217,0.15)",
                    boxShadow: "0 4px 20px rgba(74,144,217,0.1)",
                  }}
                >
                  <p className="font-sans text-xs tracking-widest uppercase mb-1" style={{ color: "#4A90D9" }}>
                    {item.year}
                  </p>
                  <h3 className="font-heading font-semibold text-lg mb-2" style={{ color: "#1A3A5C" }}>
                    {item.title}
                  </h3>
                  <p className="font-sans text-gray-600 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
