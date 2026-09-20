"use client";

// components/WeddingGiftSection.tsx
// Wedding Gift — informasi rekening & alamat pengiriman hadiah dengan tombol salin
// Soft Blue Elegance — section GELAP (navy gradient)

import { useState } from "react";
import { motion } from "framer-motion";
import { FaGift, FaRegCopy, FaCheck, FaMapMarkerAlt, FaUniversity } from "react-icons/fa";

// ──────────────────────────────────────────────
// Data rekening & alamat — sesuaikan di sini
// ──────────────────────────────────────────────
const BANK_ACCOUNTS = [
  {
    id: "bca",
    bank: "Bank BCA",
    number: "1234567890",
    holder: "Bana Pratama",
  },
  {
    id: "mandiri",
    bank: "Bank Mandiri",
    number: "0987654321",
    holder: "Mona Sari",
  },
] as const;

const GIFT_ADDRESS = {
  recipient: "Bana & Mona",
  address:
    "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
};
// ──────────────────────────────────────────────

export default function WeddingGiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // clipboard tidak tersedia — abaikan
    }
  };

  return (
    <section
      id="gift"
      className="relative py-20 px-4 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0F2340 0%, #1A3A5C 60%, #2C5282 100%)",
      }}
    >
      {/* Background ornamen */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#4A90D9]/10 blur-3xl" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#7DB8E8]/10 blur-3xl" />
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
            <FaGift className="text-[#7DB8E8] text-xl" />
          </div>
          <p className="font-sans text-[#7DB8E8] text-xs tracking-[0.4em] uppercase mb-3">
            Tanda Kasih
          </p>
          <h2
            className="font-script text-white mb-4"
            style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)" }}
          >
            Wedding Gift
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: "#4A90D9" }} />
            <span className="text-[#7DB8E8] text-base">❧</span>
            <div className="h-px w-16" style={{ background: "#4A90D9" }} />
          </div>
          <p className="font-serif text-[#B8D9F0] text-sm italic mt-4">
            Doa restu Anda sudah lebih dari cukup. Namun jika berkenan memberi
            tanda kasih, dapat melalui:
          </p>
        </motion.div>

        {/* Kartu rekening */}
        <div className="space-y-4 mb-8">
          {BANK_ACCOUNTS.map((acc, idx) => (
            <motion.div
              key={acc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative p-5"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(74,144,217,0.3)",
                borderRadius: "20px",
                backdropFilter: "blur(6px)",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <FaUniversity className="text-[#7DB8E8] text-base flex-shrink-0" />
                <p className="font-heading text-white font-semibold text-base">
                  {acc.bank}
                </p>
              </div>
              <p className="font-sans text-[#B8D9F0] text-lg tracking-widest mb-1">
                {acc.number}
              </p>
              <p className="font-sans text-[#B8D9F0]/70 text-xs mb-3">
                a.n. {acc.holder}
              </p>
              <button
                type="button"
                onClick={() => handleCopy(acc.id, acc.number)}
                className="flex items-center gap-2 px-4 py-2 font-sans text-xs tracking-wider uppercase rounded-full transition-colors text-white"
                style={{
                  background: "#4A90D9",
                  border: "1px solid rgba(125,184,232,0.5)",
                }}
              >
                {copiedId === acc.id ? (
                  <>
                    <FaCheck /> Tersalin
                  </>
                ) : (
                  <>
                    <FaRegCopy /> Salin No. Rekening
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Alamat pengiriman hadiah */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative p-5"
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(74,144,217,0.3)",
            borderRadius: "20px",
            backdropFilter: "blur(6px)",
          }}
        >
          <div className="flex items-start gap-3">
            <FaMapMarkerAlt className="text-[#7DB8E8] text-lg flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="font-heading text-white font-semibold text-base mb-1">
                Kirim Hadiah
              </p>
              <p className="font-sans text-[#B8D9F0] text-sm mb-0.5">
                {GIFT_ADDRESS.recipient}
              </p>
              <p className="font-sans text-[#B8D9F0]/70 text-sm leading-relaxed">
                {GIFT_ADDRESS.address}
              </p>
              <button
                type="button"
                onClick={() => handleCopy("address", GIFT_ADDRESS.address)}
                className="mt-3 flex items-center gap-2 px-4 py-2 font-sans text-xs tracking-wider uppercase rounded-full transition-colors text-white"
                style={{
                  background: "#4A90D9",
                  border: "1px solid rgba(125,184,232,0.5)",
                }}
              >
                {copiedId === "address" ? (
                  <>
                    <FaCheck /> Tersalin
                  </>
                ) : (
                  <>
                    <FaRegCopy /> Salin Alamat
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
