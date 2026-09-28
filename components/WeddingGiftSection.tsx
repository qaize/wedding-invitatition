"use client";

// components/WeddingGiftSection.tsx
// Wedding Gift — data dari /api/settings — Soft Blue Elegance (navy gradient)

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  FaGift,
  FaRegCopy,
  FaCheck,
  FaMapMarkerAlt,
  FaUniversity,
} from "react-icons/fa";
import type { BankAccount } from "@/lib/settings";
import {
  type SectionVariant,
  SECTION_BG,
  SECTION_COLORS,
} from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

const DEFAULT_BANKS: BankAccount[] = [
  { id: "bca", bank: "Bank BCA", number: "1234567890", holder: "Bana Pratama" },
  {
    id: "mandiri",
    bank: "Bank Mandiri",
    number: "0987654321",
    holder: "Mona Sari",
  },
];

interface GiftSettings {
  bankAccounts: BankAccount[];
  recipient: string;
  address: string;
  showBank: boolean;
  showAddress: boolean;
  collapse: boolean;  // true = pakai tombol buka, false = langsung tampil
  subtitle: string;   // redaksi bawah judul
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay },
  }),
};

export default function WeddingGiftSection({
  variant = "dark",
}: {
  variant?: SectionVariant;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [gift, setGift] = useState<GiftSettings>({
    bankAccounts: DEFAULT_BANKS,
    recipient: "Bana & Mona",
    address:
      "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
    showBank: true,
    showAddress: true,
    collapse: true,
    subtitle: "Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih untuk kami, dapat melalui:",
  });
  const c = SECTION_COLORS[variant];
  const [sectionOrnamentKey, setSectionOrnamentKey] = useState("corner");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        let banks = DEFAULT_BANKS;
        try {
          banks = JSON.parse(s.bank_accounts ?? "[]");
        } catch {
          /* pakai default */
        }
        const collapse = s.gift_collapse !== "0";  // default true (collapse)
        setGift({
          bankAccounts: banks.length > 0 ? banks : DEFAULT_BANKS,
          recipient: s.gift_recipient || "Bana & Mona",
          address:
            s.gift_address ||
            "Jl. Bypass Kuranji No. 1, Kuranji, Kota Padang, Sumatera Barat 25154",
          showBank: s.gift_show_bank !== "0",
          showAddress: s.gift_show_address !== "0",
          collapse,
          subtitle: s.gift_subtitle || "Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih untuk kami, dapat melalui:",
        });
        // Kalau collapse = false → langsung buka konten
        if (!collapse) setIsOpen(true);
        setSectionOrnamentKey(s.section_ornament || "corner");
      })
      .catch(() => {});
  }, []);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      /* clipboard tidak tersedia */
    }
  };

  // Jika keduanya disembunyikan, sembunyikan seluruh section
  if (!gift.showBank && !gift.showAddress) return null;

  return (
    <section
      id="gift"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer
        config={getSectionOrnament(sectionOrnamentKey)}
        variant={variant}
      />
      {/* Background ornamen */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-16 -left-16 w-64 h-64 rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary),0.10)" }}
        />
        <div
          className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary-light),0.10)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-primary) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-6"
        >
          <div className="flex justify-center mb-3">
            <FaGift style={{ color: c.label }} className="text-xl" />
          </div>
          <p
            className="font-sans text-xs tracking-[0.4em] uppercase mb-3"
            style={{ color: c.label }}
          >
            Tanda Kasih
          </p>
          <h2
            className="font-script mb-4"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 4rem)",
              color: c.titleScript,
            }}
          >
            Hadiah Pernikahan
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base" style={{ color: c.dividerIcon }}>
              ❧
            </span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
          <p
            className="font-serif text-sm italic mb-6"
            style={{ color: c.subtitle }}
          >
            {gift.subtitle}
          </p>

          {/* Tombol toggle — hanya tampil kalau mode collapse aktif */}
          {gift.collapse && (
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-6 py-2.5 font-sans text-xs tracking-[0.2em] uppercase font-semibold rounded-full transition-all duration-200 active:scale-95"
            style={{
              background: isOpen ? "rgba(var(--rgb-primary),0.18)" : c.cardBg,
              border: `1px solid ${c.cardBorder}`,
              color: c.subtitle,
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
          )}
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
                      transition={{
                        delay: idx * 0.1,
                        duration: 0.35,
                        ease: "easeOut",
                      }}
                      className="relative overflow-hidden"
                      style={{
                        background: c.cardBg,
                        border: `1px solid ${c.cardBorder}`,
                        borderRadius: "20px",
                        backdropFilter: "blur(6px)",
                        boxShadow: c.cardShadow,
                      }}
                      whileHover={{
                        scale: 1.01,
                        transition: { duration: 0.18 },
                      }}
                    >
                      {/* Layout: logo strip kiri + info kanan */}
                      <div className="flex items-stretch min-h-[120px]">

                        {/* Panel logo — background putih agar logo berwarna kontras */}
                        <div
                          className="flex items-center justify-center flex-shrink-0 px-5"
                          style={{
                            background: "white",
                            width: 130,
                            borderRight: `1px solid ${c.cardBorder}`,
                            borderRadius: "20px 0 0 20px",
                          }}
                        >
                          {acc.logo_key ? (
                            <Image
                              src={`/images/logo_${acc.logo_key}.png`}
                              alt={acc.bank}
                              width={100}
                              height={60}
                              className="object-contain w-[90px] h-auto"
                            />
                          ) : (
                            <FaUniversity
                              className="text-3xl"
                              style={{ color: "var(--color-primary)" }}
                            />
                          )}
                        </div>

                        {/* Info rekening */}
                        <div className="flex-1 flex flex-col justify-center p-4 gap-1">
                          {/* Nama bank (selalu tampil sebagai label kecil) */}
                          <p
                            className="font-sans text-xs font-semibold uppercase tracking-wider"
                            style={{ color: c.label, opacity: 0.8 }}
                          >
                            {acc.bank}
                          </p>

                          {/* Nomor rekening */}
                          <p
                            className="font-sans text-base font-bold tracking-widest"
                            style={{ color: c.title }}
                          >
                            {acc.number}
                          </p>

                          {/* Atas nama */}
                          <p
                            className="font-sans text-xs"
                            style={{ color: c.text }}
                          >
                            a.n. {acc.holder}
                          </p>

                          {/* Tombol salin */}
                          <button
                            type="button"
                            onClick={() => handleCopy(acc.id, acc.number)}
                            className="mt-2 self-start flex items-center gap-1.5 px-3 py-1.5 font-sans text-xs tracking-wider uppercase rounded-full transition-all text-white active:scale-95"
                            style={{
                              background: copiedId === acc.id
                                ? "var(--color-primary-light)"
                                : "var(--color-primary)",
                            }}
                          >
                            {copiedId === acc.id ? (
                              <><FaCheck /> Tersalin</>
                            ) : (
                              <><FaRegCopy /> Salin</>
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Alamat pengiriman hadiah */}
              {gift.showAddress && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: gift.bankAccounts.length * 0.1,
                    duration: 0.35,
                    ease: "easeOut",
                  }}
                  className="relative p-5 mb-2"
                  style={{
                    background: c.cardBg,
                    border: `1px solid ${c.cardBorder}`,
                    borderRadius: "20px",
                    backdropFilter: "blur(6px)",
                  }}
                  whileHover={{ scale: 1.01, transition: { duration: 0.18 } }}
                >
                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt
                      className="text-lg flex-shrink-0 mt-1"
                      style={{ color: c.label }}
                    />
                    <div className="flex-1">
                      <p
                        className="font-heading font-semibold text-base mb-1"
                        style={{ color: c.title }}
                      >
                        Kirim Hadiah
                      </p>
                      <p
                        className="font-sans text-sm mb-0.5"
                        style={{ color: c.subtitle }}
                      >
                        {gift.recipient}
                      </p>
                      <p
                        className="font-sans text-sm leading-relaxed"
                        style={{ color: c.text }}
                      >
                        {gift.address}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopy("address", gift.address)}
                        className="mt-3 flex items-center gap-2 px-4 py-2 font-sans text-xs tracking-wider uppercase rounded-full transition-all text-white active:scale-95"
                        style={{
                          background: "var(--color-primary)",
                          border:
                            "1px solid rgba(var(--rgb-primary-light),0.5)",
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
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
