"use client";

// components/WeddingGiftSection.tsx
// Wedding Gift — data dari /api/settings — Soft Blue Elegance (navy gradient)

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGift, FaRegCopy, FaCheck, FaMapMarkerAlt, FaUniversity } from "react-icons/fa";
import type { BankAccount } from "@/lib/settings";

const DEFAULT_BANKS: BankAccount[] = [
  { id: "bca",     bank: "Bank BCA",     number: "1234567890", holder: "Bana Pratama" },
  { id: "mandiri", bank: "Bank Mandiri", number: "0987654321", holder: "Mona Sari"    },
];

interface GiftSettings {
  bankAccounts:  BankAccount[];
  recipient:     string;
  address:       string;
  showBank:      boolean;
  showAddress:   boolean;
}

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay },
  }),
};

export default function WeddingGiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isOpen, setIsOpen]     = useState(false);
  const [gift, setGift] = useState<GiftSettings>({
    bankAccounts: DEFAULT_BANKS,
    recipient:    "Bana & Mona",
    address:      "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
    showBank:     true,
    showAddress:  true,
  });

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        let banks = DEFAULT_BANKS;
        try { banks = JSON.parse(s.bank_accounts ?? "[]"); } catch { /* pakai default */ }
        setGift({
          bankAccounts: banks.length > 0 ? banks : DEFAULT_BANKS,
          recipient:    s.gift_recipient    || "Bana & Mona",
          address:      s.gift_address      || "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
          showBank:     s.gift_show_bank    !== "0",
          showAddress:  s.gift_show_address !== "0",
        });
      })
      .catch(() => {});
  }, []);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch { /* clipboard tidak tersedia */ }
  };

  // Jika keduanya disembunyikan, sembunyikan seluruh section
  if (!gift.showBank && !gift.showAddress) return null;

  return (
    <section
      id="gift"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0F2340 0%, #1A3A5C 60%, #2C5282 100%)" }}
    >
      {/* Background ornamen */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#4A90D9]/10 blur-3xl" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#7DB8E8]/10 blur-3xl" />
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "radial-gradient(circle, #4A90D9 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      </div>

      <div className="relative max-w-2xl mx-auto">
        {/* Header — klik untuk toggle */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-6"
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
            Hadiah Pernikahan
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16" style={{ background: "#4A90D9" }} />
            <span className="text-[#7DB8E8] text-base">❧</span>
            <div className="h-px w-16" style={{ background: "#4A90D9" }} />
          </div>
          <p className="font-serif text-[#B8D9F0] text-sm italic mb-6">
            Doa restu Anda sudah lebih dari cukup.
          </p>

          {/* Tombol toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-6 py-2.5 font-sans text-xs tracking-[0.2em] uppercase font-semibold rounded-full transition-all duration-200 active:scale-95"
            style={{
              background: isOpen ? "rgba(74,144,217,0.25)" : "rgba(255,255,255,0.08)",
              border:     "1px solid rgba(74,144,217,0.45)",
              color:      "#B8D9F0",
            }}
          >
            <FaGift className="text-xs" />
            {isOpen ? "Tutup Info Hadiah" : "Lihat Info Hadiah"}
            <motion.span
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-xs"
            >
              ▾
            </motion.span>
          </button>
        </motion.div>

        {/* Konten collapsible */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="gift-content"
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ overflow: "hidden" }}
            >
              {/* Kartu rekening */}
              {gift.showBank && (
                <div className="space-y-4 mb-8">
                  {gift.bankAccounts.map((acc, idx) => (
                    <motion.div
                      key={acc.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1, duration: 0.35, ease: "easeOut" }}
                      className="relative p-5"
                      style={{
                        background:    "rgba(255,255,255,0.08)",
                        border:        "1px solid rgba(74,144,217,0.3)",
                        borderRadius:  "20px",
                        backdropFilter: "blur(6px)",
                      }}
                      whileHover={{ scale: 1.01, transition: { duration: 0.18 } }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <FaUniversity className="text-[#7DB8E8] text-base flex-shrink-0" />
                        <p className="font-heading text-white font-semibold text-base">{acc.bank}</p>
                      </div>
                      <p className="font-sans text-[#B8D9F0] text-lg tracking-widest mb-1">{acc.number}</p>
                      <p className="font-sans text-[#B8D9F0]/70 text-xs mb-3">a.n. {acc.holder}</p>
                      <button
                        type="button"
                        onClick={() => handleCopy(acc.id, acc.number)}
                        className="flex items-center gap-2 px-4 py-2 font-sans text-xs tracking-wider uppercase rounded-full transition-all text-white active:scale-95"
                        style={{ background: "#4A90D9", border: "1px solid rgba(125,184,232,0.5)" }}
                      >
                        {copiedId === acc.id ? <><FaCheck /> Tersalin</> : <><FaRegCopy /> Salin No. Rekening</>}
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Alamat pengiriman hadiah */}
              {gift.showAddress && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (gift.bankAccounts.length) * 0.1, duration: 0.35, ease: "easeOut" }}
                  className="relative p-5 mb-2"
                  style={{
                    background:    "rgba(255,255,255,0.08)",
                    border:        "1px solid rgba(74,144,217,0.3)",
                    borderRadius:  "20px",
                    backdropFilter: "blur(6px)",
                  }}
                  whileHover={{ scale: 1.01, transition: { duration: 0.18 } }}
                >
                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt className="text-[#7DB8E8] text-lg flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <p className="font-heading text-white font-semibold text-base mb-1">Kirim Hadiah</p>
                      <p className="font-sans text-[#B8D9F0] text-sm mb-0.5">{gift.recipient}</p>
                      <p className="font-sans text-[#B8D9F0]/70 text-sm leading-relaxed">{gift.address}</p>
                      <button
                        type="button"
                        onClick={() => handleCopy("address", gift.address)}
                        className="mt-3 flex items-center gap-2 px-4 py-2 font-sans text-xs tracking-wider uppercase rounded-full transition-all text-white active:scale-95"
                        style={{ background: "#4A90D9", border: "1px solid rgba(125,184,232,0.5)" }}
                      >
                        {copiedId === "address" ? <><FaCheck /> Tersalin</> : <><FaRegCopy /> Salin Alamat</>}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
