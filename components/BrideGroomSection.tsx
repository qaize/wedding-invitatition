"use client";

// components/BrideGroomSection.tsx
// Bagian profil mempelai wanita & pria — tema Soft Blue Elegance
// Data diambil dari /api/settings

import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import FlowerOrnament from "./FlowerOrnament";
import ScrollReveal, { ScrollRevealItem } from "./ScrollReveal";
import type { WeddingSettings } from "@/lib/settings";
import { type SectionVariant, SECTION_BG, SECTION_COLORS } from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

const PLACEHOLDER_BRIDE = "https://picsum.photos/seed/mona/400/400";
const PLACEHOLDER_GROOM  = "https://picsum.photos/seed/bana/400/400";

const cardVariants = {
  hidden:  { opacity: 0, y: 40, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)", transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
};

interface ProfileCardProps {
  role:             "Mempelai Wanita" | "Mempelai Pria";
  nickname:         string;
  fullName:         string;
  fatherName:       string;
  motherName:       string;
  motherDeceased?:  boolean;
  photo:            string;
  photos?:          string[]; // array URL foto tambahan (selain foto utama)
  placeholder:      string;
  childOrder?:      string;
  variant:          SectionVariant;
  // Sosial media
  ig?:              string;
  fb?:              string;
  x?:               string;
  tiktok?:          string;
  showSocmed?:      boolean;
}

function ProfileCard({
  role, nickname, fullName, fatherName, motherName,
  motherDeceased = false, photo, photos, placeholder, childOrder, variant,
  ig, fb, x, tiktok, showSocmed = true,
}: ProfileCardProps) {
  const c = SECTION_COLORS[variant];

  // Gabungkan foto utama + foto tambahan, buang yang kosong
  const allPhotos = useMemo(() => {
    const combined = [photo, ...(photos ?? [])].filter(Boolean) as string[];
    return combined.length > 0 ? combined : [placeholder];
  }, [photo, photos, placeholder]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  // Reset index bila daftar foto berubah (mis. setelah settings dimuat)
  useEffect(() => {
    setCurrentIndex(0);
    setPrevIndex(null);
  }, [allPhotos.length]);

  // Slideshow otomatis tiap 4 detik (hanya jika lebih dari 1 foto)
  useEffect(() => {
    if (allPhotos.length <= 1) return;
    const id = setInterval(() => {
      setCurrentIndex((idx) => {
        setPrevIndex(idx);
        return (idx + 1) % allPhotos.length;
      });
    }, 4000);
    return () => clearInterval(id);
  }, [allPhotos.length]);

  // Jump ke foto tertentu (via dot indicator)
  const goTo = (i: number) => {
    if (i === currentIndex) return;
    setPrevIndex(currentIndex);
    setCurrentIndex(i);
  };

  const currentSrc = allPhotos[currentIndex] ?? placeholder;
  const prevSrc = prevIndex !== null ? allPhotos[prevIndex] : null;

  // Daftar sosmed yang diisi + URL builder
  const socmedList = [
    {
      key: "ig",     username: ig,     icon: <FaInstagram />,
      buildUrl: (u: string) => `https://instagram.com/${u.replace(/^@/, "")}`,
    },
    {
      key: "fb",     username: fb,     icon: <FaFacebook />,
      buildUrl: (u: string) => u.startsWith("http") ? u : `https://facebook.com/${u.replace(/^@/, "")}`,
    },
    {
      key: "x",      username: x,      icon: <FaXTwitter />,
      buildUrl: (u: string) => `https://x.com/${u.replace(/^@/, "")}`,
    },
    {
      key: "tiktok", username: tiktok, icon: <FaTiktok />,
      buildUrl: (u: string) => `https://tiktok.com/@${u.replace(/^@/, "")}`,
    },
  ].filter((s) => s.username && s.username.trim() !== "");

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="flex flex-col items-center text-center px-4 w-full"
    >
      {/* Card portrait 3:4 dengan Ken Burns crossfade slideshow */}
      <div
        className="relative w-full mb-5 overflow-hidden rounded-2xl max-w-[280px] sm:max-w-[300px]"
        style={{
          border:    "1px solid rgba(var(--rgb-primary),0.25)",
          boxShadow: "0 8px 32px rgba(var(--rgb-dark-mid),0.15)",
          background: "var(--color-soft-mid)",
        }}
      >
        {/* Kontainer foto rasio 3:4 */}
        <div className="relative w-full overflow-hidden rounded-2xl" style={{ aspectRatio: "3 / 4" }}>
          {/* Layer prev: foto sebelumnya, fade out */}
          <AnimatePresence>
            {prevSrc && prevSrc !== currentSrc && (
              <motion.div
                key={`prev-${prevIndex}`}
                className="absolute inset-0"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              >
                <Image
                  src={prevSrc}
                  alt=""
                  fill
                  aria-hidden
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 280px, 300px"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Layer current: foto aktif, fade in + Ken Burns */}
          <motion.div
            key={`current-${currentIndex}`}
            className="absolute inset-0"
            initial={{ opacity: prevSrc && prevSrc !== currentSrc ? 0 : 1 }}
            animate={{
              opacity: 1,
              // Ken Burns: zoom-in vs zoom-out bergantian per foto
              scale: currentIndex % 2 === 0 ? [1, 1.08] : [1.08, 1],
            }}
            transition={{
              opacity: { duration: 1.2, ease: "easeInOut" },
              scale:   { duration: 4, ease: "linear" },
            }}
          >
            <Image
              src={currentSrc}
              alt={`Foto ${nickname}`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 640px) 280px, 300px"
            />
          </motion.div>

          {/* Gradient gelap di bawah foto */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)" }}
          />

          {/* Nickname overlay di atas gradient */}
          <h3
            className="absolute bottom-3 inset-x-0 text-center text-white font-script leading-tight px-2"
            style={{ fontSize: "clamp(2rem, 7vw, 2.75rem)", textShadow: "0 2px 12px rgba(0,0,0,0.45)" }}
          >
            {nickname}
          </h3>
        </div>

        {/* Dot indicator — hanya bila > 1 foto */}
        {allPhotos.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 py-2.5">
            {allPhotos.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Lihat foto ke-${i + 1}`}
                onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width:      i === currentIndex ? "9px" : "6px",
                  height:     i === currentIndex ? "9px" : "6px",
                  background: i === currentIndex
                    ? "rgba(var(--rgb-primary),1)"
                    : "rgba(var(--rgb-primary),0.3)",
                }}
              />
            ))}
          </div>
        )}
      </div>

      <p className="font-sans text-xs tracking-[0.3em] uppercase mb-2" style={{ color: c.label }}>{role}</p>

      {/* Sosial Media — centered, low contrast, di bawah nickname */}
      {showSocmed && socmedList.length > 0 && (
        <div className="flex items-center justify-center gap-3 mt-1 mb-2 flex-wrap">
          {socmedList.map(({ key, username, icon, buildUrl }) => (
            <a
              key={key}
              href={buildUrl(username!)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-sans text-xs px-3 py-1.5 rounded-full transition-all duration-300"
              style={{
                color:      c.label,
                opacity:    0.75,
                border:     "1px solid rgba(var(--rgb-primary),0.18)",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.opacity    = "1";
                el.style.background = "rgba(var(--rgb-primary),0.07)";
                el.style.boxShadow  = "0 4px 18px rgba(var(--rgb-primary),0.22), 0 1px 4px rgba(var(--rgb-primary),0.10)";
                el.style.transform  = "translateY(-1px)";
                el.style.borderColor = "rgba(var(--rgb-primary),0.40)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.opacity    = "0.75";
                el.style.background = "transparent";
                el.style.boxShadow  = "none";
                el.style.transform  = "translateY(0)";
                el.style.borderColor = "rgba(var(--rgb-primary),0.18)";
              }}
            >
              <span className="text-[13px]">{icon}</span>
              <span className="tracking-wide">{username}</span>
            </a>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 my-3">
        <div className="h-px w-10" style={{ background: c.divider }} />
        <span className="text-xs" style={{ color: c.dividerIcon }}>✦</span>
        <div className="h-px w-10" style={{ background: c.divider }} />
      </div>

      <p className="font-heading font-semibold text-base mb-1" style={{ color: c.title }}>
        {fullName}
      </p>

      {childOrder && (
        <p className="font-sans text-sm leading-relaxed mt-1" style={{ color: c.subtitle }}>
          Anak {childOrder} dari
        </p>
      )}
      {!childOrder && (
        <p className="font-sans text-sm leading-relaxed mt-1" style={{ color: c.subtitle }}>
          {role === "Mempelai Wanita" ? "Putri" : "Putra"} dari
        </p>
      )}
      <p className="font-serif text-sm font-medium mt-1" style={{ color: c.title }}>
        Bapak {fatherName}
      </p>
      <p className="font-sans text-xs mb-0.5" style={{ color: c.subtitle }}>&amp;</p>
      <p className="font-serif text-sm font-medium" style={{ color: c.title }}>
        {motherDeceased ? "Almh. " : "Ibu "}{motherName}
      </p>
    </motion.div>
  );
}

export default function BrideGroomSection({ variant = "light" }: { variant?: SectionVariant }) {
  const [settings, setSettings] = useState<WeddingSettings | null>(null);
  const [sectionOrnamentKey, setSectionOrnamentKey] = useState("corner");
  const c = SECTION_COLORS[variant];

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
      if (data.settings) {
        setSettings(mapSettings(data.settings));
        setSectionOrnamentKey(data.settings.section_ornament || "corner");
      }
    })
      .catch(() => {});
  }, []);

  // Fallback ke hardcode saat settings belum dimuat
  const s = settings;

  return (
    <section
      id="profile"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament(sectionOrnamentKey)} variant={variant} />
      <FlowerOrnament position="top-left"     size="lg" variant="blue" />
      <FlowerOrnament position="bottom-right" size="lg" variant="blue" />
      <FlowerOrnament position="top-right"    size="sm" variant="navy" />
      <FlowerOrnament position="bottom-left"  size="sm" variant="navy" />

      <div className="relative max-w-4xl mx-auto">
        <ScrollReveal direction="up" delay={0} duration={0.8} className="text-center mb-14">
          <h2 className="font-script mb-4" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: c.titleScript }}>
            Kedua Mempelai
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base" style={{ color: c.dividerIcon }}>❧</span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
        </ScrollReveal>

        <ScrollReveal
          stagger
          staggerDelay={0.25}
          amount={0.15}
          className="flex flex-col md:flex-row items-center justify-center gap-0"
        >
          {/* Mempelai Wanita */}
          <ScrollRevealItem direction="left" duration={0.8} className="flex-1 flex justify-center">
            <ProfileCard
              role="Mempelai Wanita"
              nickname={s?.bride_nickname        ?? "Mona"}
              fullName={s?.bride_fullname         ?? "Mona Fioni, S.T."}
              fatherName={s?.bride_father         ?? "Jhoni Gunawan"}
              motherName={s?.bride_mother         ?? "Fivi Sumanti"}
              motherDeceased={s?.bride_mother_deceased ?? false}
              photo={s?.bride_photo_url           ?? ""}
              photos={s?.bride_photos             ?? []}
              placeholder={PLACEHOLDER_BRIDE}
              childOrder={s?.bride_child_order}
              variant={variant}
              ig={s?.bride_ig}
              fb={s?.bride_fb}
              x={s?.bride_x}
              tiktok={s?.bride_tiktok}
              showSocmed={s?.show_bride_socmed ?? true}
            />
          </ScrollRevealItem>

          {/* Pemisah desktop */}
          <ScrollRevealItem direction="scale" duration={0.6} className="hidden md:flex flex-col items-center justify-center self-stretch px-6 py-8">
            <div className="w-px flex-1" style={{ background: c.divider }} />
            <span className="font-script text-5xl my-4" style={{ color: c.label }}>&amp;</span>
            <div className="w-px flex-1" style={{ background: c.divider }} />
          </ScrollRevealItem>

          {/* Divider mobile */}
          <div className="md:hidden flex items-center gap-3 w-full my-8 px-4">
            <div className="h-px flex-1" style={{ background: c.divider }} />
            <span className="font-script text-3xl" style={{ color: c.label }}>&amp;</span>
            <div className="h-px flex-1" style={{ background: c.divider }} />
          </div>

          {/* Mempelai Pria */}
          <ScrollRevealItem direction="right" duration={0.8} className="flex-1 flex justify-center">
            <ProfileCard
              role="Mempelai Pria"
              nickname={s?.groom_nickname        ?? "Bana"}
              fullName={s?.groom_fullname         ?? "Ikhwani Syahbana, S.T."}
              fatherName={s?.groom_father         ?? "Suriansah Taufik"}
              motherName={s?.groom_mother         ?? "Nurkhasanah"}
              motherDeceased={s?.groom_mother_deceased ?? true}
              photo={s?.groom_photo_url           ?? ""}
              photos={s?.groom_photos             ?? []}
              placeholder={PLACEHOLDER_GROOM}
              childOrder={s?.groom_child_order}
              variant={variant}
              ig={s?.groom_ig}
              fb={s?.groom_fb}
              x={s?.groom_x}
              tiktok={s?.groom_tiktok}
              showSocmed={s?.show_groom_socmed ?? true}
            />
          </ScrollRevealItem>
        </ScrollReveal>
      </div>
    </section>
  );
}

// Konversi raw Record<string,string> dari API ke WeddingSettings
function mapSettings(raw: Record<string, string>): WeddingSettings {
  let loveStory = [];
  let bankAccounts = [];
  try { loveStory    = JSON.parse(raw.love_story    ?? "[]"); } catch { loveStory    = []; }
  try { bankAccounts = JSON.parse(raw.bank_accounts ?? "[]"); } catch { bankAccounts = []; }

  // bride_photos / groom_photos bisa berupa string[] (sudah diparse) atau JSON string mentah
  const parsePhotos = (v: unknown): string[] => {
    if (Array.isArray(v)) return v.filter((x): x is string => typeof x === "string" && x.trim() !== "");
    if (typeof v === "string" && v.trim() !== "") {
      try {
        const arr = JSON.parse(v);
        return Array.isArray(arr) ? arr.filter((x): x is string => typeof x === "string" && x.trim() !== "") : [];
      } catch { return []; }
    }
    return [];
  };
  const bridePhotos = parsePhotos(raw.bride_photos);
  const groomPhotos = parsePhotos(raw.groom_photos);

  return {
    bride_nickname:        raw.bride_nickname        ?? "Mona",
    bride_fullname:        raw.bride_fullname         ?? "Mona Fioni, S.T.",
    bride_father:          raw.bride_father           ?? "Jhoni Gunawan",
    bride_mother:          raw.bride_mother           ?? "Fivi Sumanti",
    bride_mother_deceased: raw.bride_mother_deceased  === "1",
    bride_photo_url:       raw.bride_photo_url        ?? "",
    bride_photos:          bridePhotos,
    bride_tribe:           raw.bride_tribe            ?? "Minang",
    bride_child_order:     raw.bride_child_order      ?? "Pertama",
    bride_ig:              raw.bride_ig               ?? "",
    bride_fb:              raw.bride_fb               ?? "",
    bride_x:               raw.bride_x                ?? "",
    bride_tiktok:          raw.bride_tiktok           ?? "",
    show_bride_socmed:     raw.show_bride_socmed      !== "0",
    groom_nickname:        raw.groom_nickname         ?? "Bana",
    groom_fullname:        raw.groom_fullname          ?? "Ikhwani Syahbana, S.T.",
    groom_father:          raw.groom_father            ?? "Suriansah Taufik",
    groom_mother:          raw.groom_mother            ?? "Nurkhasanah",
    groom_mother_deceased: raw.groom_mother_deceased   === "1",
    groom_photo_url:       raw.groom_photo_url         ?? "",
    groom_photos:          groomPhotos,
    groom_tribe:           raw.groom_tribe            ?? "Sasak",
    groom_child_order:     raw.groom_child_order      ?? "Pertama",
    groom_ig:              raw.groom_ig               ?? "",
    groom_fb:              raw.groom_fb               ?? "",
    groom_x:               raw.groom_x                ?? "",
    groom_tiktok:          raw.groom_tiktok           ?? "",
    show_groom_socmed:     raw.show_groom_socmed      !== "0",
    profile_bg_url:        raw.profile_bg_url         ?? "",
    wedding_day:           raw.wedding_day             ?? "Jum'at",
    wedding_date:          raw.wedding_date            ?? "11 Desember 2026",
    wedding_date_iso:      raw.wedding_date_iso        ?? "2026-12-11",
    akad_time:             raw.akad_time               ?? "08.00 – 10.00 WIB",
    resepsi_time:          raw.resepsi_time            ?? "10.00 – 21.00 WIB",
    akad_venue:            raw.akad_venue              ?? "Masjid Raya Baiturrahmah",
    akad_address:          raw.akad_address            ?? "",
    akad_maps_url:         raw.akad_maps_url           ?? "",
    akad_embed_url:        raw.akad_embed_url          ?? "",
    resepsi_venue:         raw.resepsi_venue           ?? "Gedung Serbaguna Minang Fantasi",
    resepsi_address:       raw.resepsi_address         ?? "",
    resepsi_maps_url:      raw.resepsi_maps_url        ?? "",
    resepsi_embed_url:     raw.resepsi_embed_url       ?? "",
    love_story:            loveStory,
    bank_accounts:         bankAccounts,
    gift_recipient:        raw.gift_recipient          ?? "Bana & Mona",
    gift_address:          raw.gift_address            ?? "",
    gift_show_bank:        raw.gift_show_bank          !== "0",
    gift_show_address:     raw.gift_show_address       !== "0",
    gift_collapse:         raw.gift_collapse           !== "0",
    appreciation_photo_url: raw.appreciation_photo_url ?? "",
    appreciation_message:   raw.appreciation_message   ?? "",
    event_subtitle:        raw.event_subtitle          ?? "",
    gift_subtitle:         raw.gift_subtitle           ?? "",
    font_family:           raw.font_family             ?? "dancing-script",
    color_theme:           raw.color_theme             ?? "blue",
    ornament_style:        raw.ornament_style          ?? "classic",
    petal_intensity:       raw.petal_intensity         ?? "medium",
    section_ornament:      raw.section_ornament        ?? "corner",
    wedding_hashtag:       raw.wedding_hashtag         ?? "#BanaMona",
    show_section_kisah:     raw.show_section_kisah      !== "0",
    show_section_galeri:    raw.show_section_galeri     !== "0",
    show_section_gift:      raw.show_section_gift       !== "0",
    show_section_rsvp:      raw.show_section_rsvp       !== "0",
    show_section_ayat:      raw.show_section_ayat       !== "0",
    show_section_map:       raw.show_section_map        !== "0",
    show_section_doa:       raw.show_section_doa        !== "0",
    show_section_countdown: raw.show_section_countdown  !== "0",
    show_section_adab:      raw.show_section_adab       !== "0",
    same_venue:            raw.same_venue              === "1",
  };
}



