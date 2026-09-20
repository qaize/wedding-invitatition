"use client";

// components/BrideGroomSection.tsx
// Bagian profil mempelai wanita & pria — tema Soft Blue Elegance

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import FlowerOrnament from "./FlowerOrnament";

// ──────────────────────────────────────────────
// Data Mempelai — sesuaikan di sini
// ──────────────────────────────────────────────
const BRIDE = {
  nickname:    "Mona",
  fullName:    "Mona Fioni, S.T.",
  fatherName:  "Jhoni Gunawan",
  motherName:  "Fivi Sumanti",
  photo:       "/images/bride.jpg",
  placeholder: "https://picsum.photos/seed/mona/400/400",
  instagram:   "monaputri_",
};

const GROOM = {
  nickname:    "Bana",
  fullName:    "Ikhwani Syahbana, S.T.",
  fatherName:  "Suriansah Taufik",
  motherName:  "Alm. Nurkhasanah",
  photo:       "/images/groom.jpg",
  placeholder: "https://picsum.photos/seed/bana/400/400",
  instagram:   "banamaulana_",
};
// ──────────────────────────────────────────────

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

interface ProfileCardProps {
  role: "Mempelai Wanita" | "Mempelai Pria";
  nickname: string;
  fullName: string;
  fatherName: string;
  motherName: string;
  motherDeceased?: boolean;
  photo: string;
  placeholder: string;
  instagram?: string;
}

function ProfileCard({
  role,
  nickname,
  fullName,
  fatherName,
  motherName,
  motherDeceased = false,
  photo,
  placeholder,
}: ProfileCardProps) {
  const [imgSrc, setImgSrc] = useState(photo);
  return (
    <motion.div
      variants={cardVariants}
      className="flex flex-col items-center text-center px-4 w-full"
    >
      {/* Bingkai foto dengan ornamen sudut */}
      <div className="relative mb-6">
        {/* Ornamen sudut bingkai — atas kiri */}
        <span
          className="absolute -top-3 -left-3 text-blue-300/60 text-2xl z-10 select-none"
          aria-hidden
        >
          ✦
        </span>
        {/* atas kanan */}
        <span
          className="absolute -top-3 -right-3 text-blue-300/60 text-2xl z-10 select-none"
          aria-hidden
        >
          ✦
        </span>
        {/* bawah kiri */}
        <span
          className="absolute -bottom-3 -left-3 text-blue-300/60 text-2xl z-10 select-none"
          aria-hidden
        >
          ✦
        </span>
        {/* bawah kanan */}
        <span
          className="absolute -bottom-3 -right-3 text-blue-300/60 text-2xl z-10 select-none"
          aria-hidden
        >
          ✦
        </span>

        {/* Frame border double — biru, rounded */}
        <div
          className="p-1 rounded-full"
          style={{
            border: "2px solid rgba(74,144,217,0.6)",
            boxShadow: "0 0 0 6px rgba(74,144,217,0.12), 0 8px 32px rgba(26,58,92,0.18)",
          }}
        >
          <div className="rounded-full" style={{ border: "1px solid rgba(74,144,217,0.3)" }}>
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 overflow-hidden bg-blue-50 rounded-full">
              <Image
                src={imgSrc}
                alt={`Foto ${nickname}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 224px, 256px"
                onError={() => setImgSrc(placeholder)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Label peran */}
      <p className="font-sans text-blue-500 text-xs tracking-[0.3em] uppercase mb-2">
        {role}
      </p>

      {/* Nama panggilan — script besar */}
      <h3
        className="font-script leading-tight mb-1"
        style={{ fontSize: "clamp(2.5rem, 8vw, 3.5rem)", color: "#1A3A5C" }}
      >
        {nickname}
      </h3>

      {/* Garis pemisah biru */}
      <div className="flex items-center gap-2 my-3">
        <div className="h-px w-10 bg-blue-300/40" />
        <span className="text-blue-300/60 text-xs">✦</span>
        <div className="h-px w-10 bg-blue-300/40" />
      </div>

      {/* Nama lengkap */}
      <p className="font-heading font-semibold text-base mb-3" style={{ color: "#1A3A5C" }}>
        {fullName}
      </p>

      {/* Putri/Putra dari */}
      <p className="font-sans text-slate-500 text-sm leading-relaxed">
        {role === "Mempelai Wanita" ? "Putri" : "Putra"} dari
      </p>
      <p className="font-serif text-sm font-medium mt-1" style={{ color: "#1A3A5C" }}>
        Bapak {fatherName}
      </p>
      <p className="font-sans text-slate-400 text-xs mb-0.5">&amp;</p>
      <p className="font-serif text-sm font-medium" style={{ color: "#1A3A5C" }}>
        {motherDeceased ? "Almh. " : "Ibu "}{motherName}
      </p>
    </motion.div>
  );
}

export default function BrideGroomSection() {
  return (
    <section
      id="profile"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F0F7FF 0%, #E8F4FD 100%)" }}
    >
      {/* Ornamen bunga sudut — variant sudah dipetakan ke palet biru */}
      <FlowerOrnament position="top-left"     size="lg" variant="gold" />
      <FlowerOrnament position="bottom-right" size="lg" variant="gold" />
      <FlowerOrnament position="top-right"    size="sm" variant="burgundy" />
      <FlowerOrnament position="bottom-left"  size="sm" variant="burgundy" />

      <div className="relative max-w-4xl mx-auto">
        {/* Header section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          {/* Label kecil */}
          <p className="font-sans text-blue-500 text-xs tracking-[0.4em] uppercase mb-3">
            Bismillahirrahmanirrahim
          </p>

          {/* Heading */}
          <h2
            className="font-script mb-4"
            style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: "#1A3A5C" }}
          >
            The Bride & Groom
          </h2>

          {/* Garis dekoratif */}
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-blue-300/40" />
            <span className="text-blue-300/60 text-base">❧</span>
            <div className="h-px w-16 bg-blue-300/40" />
          </div>

          {/* Ayat */}
          <p className="font-serif text-slate-500 text-sm italic mt-5 max-w-md mx-auto leading-relaxed">
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu
            isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa
            tenteram kepadanya."
          </p>
          <p className="font-sans text-blue-500 text-xs mt-2 tracking-wide">
            — Q.S. Ar-Rum: 21
          </p>
        </motion.div>

        {/* Kartu profil — flex row di desktop dengan pemisah di tengah */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-0"
        >
          {/* Mempelai Wanita */}
          <div className="flex-1 flex justify-center">
            <ProfileCard
              role="Mempelai Wanita"
              nickname={BRIDE.nickname}
              fullName={BRIDE.fullName}
              fatherName={BRIDE.fatherName}
              motherName={BRIDE.motherName}
              photo={BRIDE.photo}
              placeholder={BRIDE.placeholder}
              instagram={BRIDE.instagram}
            />
          </div>

          {/* Pemisah "&" di tengah — hanya di desktop */}
          <div className="hidden md:flex flex-col items-center justify-center self-stretch px-6 py-8">
            <div className="w-px flex-1 bg-blue-300/40" />
            <span className="font-script text-5xl my-4" style={{ color: "#4A90D9" }}>&amp;</span>
            <div className="w-px flex-1 bg-blue-300/40" />
          </div>

          {/* Divider mobile */}
          <div className="md:hidden flex items-center gap-3 w-full my-8 px-4">
            <div className="h-px flex-1 bg-blue-300/40" />
            <span className="font-script text-3xl" style={{ color: "#4A90D9" }}>&amp;</span>
            <div className="h-px flex-1 bg-blue-300/40" />
          </div>

          {/* Mempelai Pria */}
          <div className="flex-1 flex justify-center">
            <ProfileCard
              role="Mempelai Pria"
              nickname={GROOM.nickname}
              fullName={GROOM.fullName}
              fatherName={GROOM.fatherName}
              motherName={GROOM.motherName}
              motherDeceased={true}
              photo={GROOM.photo}
              placeholder={GROOM.placeholder}
              instagram={GROOM.instagram}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
