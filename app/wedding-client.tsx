"use client";

// app/wedding-client.tsx
// Komponen client utama undangan — di-render oleh app/page.tsx (server component)
// Tema: Soft Blue Elegance

import { useState, useEffect, useRef, Suspense, useMemo } from "react";
import dynamic from "next/dynamic";
import type { AudioPlayerHandle } from "@/components/AudioPlayer";
import AudioPlayer from "@/components/AudioPlayer";
import FloatingPetals from "@/components/FloatingPetals";
import CoverSection from "@/components/CoverSection";
import {
  getPetalIntensity,
  getOrnamentStyle,
  getSectionOrnament,
} from "@/lib/template-options";

const WeddingIntro = dynamic(() => import("@/components/WeddingIntro"), {
  ssr: false,
});

// Lazy-load komponen besar agar performa optimal
const AyatSection = dynamic(() => import("@/components/AyatSection"), {
  ssr: false,
});
const BrideGroomSection = dynamic(
  () => import("@/components/BrideGroomSection"),
  { ssr: false },
);
const EventSection = dynamic(() => import("@/components/EventSection"), {
  ssr: false,
});
const LoveStorySection = dynamic(
  () => import("@/components/LoveStorySection"),
  { ssr: false },
);
const GallerySection = dynamic(() => import("@/components/GallerySection"), {
  ssr: false,
});
const DoaSection = dynamic(() => import("@/components/DoaSection"), {
  ssr: false,
});
const WeddingGiftSection = dynamic(
  () => import("@/components/WeddingGiftSection"),
  { ssr: false },
);
const RSVPSection = dynamic(() => import("@/components/RSVPSection"), {
  ssr: false,
});
const MapSection = dynamic(() => import("@/components/MapSection"), {
  ssr: false,
});
const CountdownSection = dynamic(
  () => import("@/components/CountdownSection"),
  { ssr: false },
);
const AppreciationSection = dynamic(
  () => import("@/components/AppreciationSection"),
  { ssr: false },
);
const AdabWalimahSection = dynamic(
  () => import("@/components/AdabWalimahSection"),
  { ssr: false },
);

// Footer sederhana
function Footer({
  hashtag,
  brideNick,
  groomNick,
  weddingDate,
  musicCredit,
}: {
  hashtag?: string;
  brideNick?: string;
  groomNick?: string;
  weddingDate?: string;
  musicCredit?: string;
}) {
  return (
    <footer
      className="pt-10 pb-28 px-4 text-center"
      style={{ background: "var(--color-dark)" }}
    >
      <p
        className="font-script text-3xl mb-2"
        style={{ color: "var(--color-primary-light)" }}
      >
        {brideNick ?? "Mona"} &amp; {groomNick ?? "Bana"}
      </p>
      <p
        className="font-sans text-xs tracking-widest uppercase mb-4"
        style={{ color: "rgba(var(--rgb-primary-light),0.85)" }}
      >
        {weddingDate ?? "11 Desember 2026"}
      </p>
      <div className="flex items-center justify-center gap-3 mb-4">
        <div
          className="h-px w-12"
          style={{ background: "rgba(var(--rgb-primary),0.55)" }}
        />
        <span
          className="text-xs"
          style={{ color: "rgba(var(--rgb-primary-light),0.75)" }}
        >
          ✦
        </span>
        <div
          className="h-px w-12"
          style={{ background: "rgba(var(--rgb-primary),0.55)" }}
        />
      </div>
      <p
        className="font-serif text-xs italic max-w-xs mx-auto"
        style={{ color: "rgba(var(--rgb-primary-light),0.90)" }}
      >
        "Nikahkanlah orang-orang yang masih membujang di antara kamu dan juga
        orang-orang yang layak (menikah) dari hamba-hamba sahayamu, baik
        laki-laki maupun perempuan. Jika mereka miskin, Allah akan memberi
        kemampuan kepada mereka dengan karunia-Nya. Dan Allah Maha Luas
        (pemberian-Nya). Maha Mengetahui."
      </p>
      <p
        className="font-sans text-xs mt-1"
        style={{ color: "rgba(var(--rgb-primary-light),0.80)" }}
      >
        — Q.S. An-Nur: 32
      </p>
      {hashtag && (
        <p
          className="font-sans text-sm tracking-widest mt-6"
          style={{ color: "rgba(var(--rgb-primary-light),0.85)" }}
        >
          {hashtag}
        </p>
      )}
      {musicCredit && (
        <p
          className="font-sans text-xs mt-3"
          style={{ color: "rgba(var(--rgb-primary-light),0.50)" }}
        >
          ♪ {musicCredit}
        </p>
      )}
      <p
        className="font-sans text-xs mt-4"
        style={{ color: "rgba(var(--rgb-primary-light),0.55)" }}
      >
        Made with ♥ by {brideNick ?? "Mona"} &amp; {groomNick ?? "Bana"}
      </p>
    </footer>
  );
}

// Semua nav items — akan difilter berdasarkan settings
const ALL_NAV_ITEMS = [
  { href: "#profile", label: "Mempelai", id: "profile", alwaysShow: true },
  { href: "#acara", label: "Acara", id: "acara", alwaysShow: true },
  { href: "#map", label: "Peta", id: "map", settingKey: "show_section_map" },
  {
    href: "#kisah",
    label: "Kisah",
    id: "kisah",
    settingKey: "show_section_kisah",
  },
  {
    href: "#galeri",
    label: "Galeri",
    id: "galeri",
    settingKey: "show_section_galeri",
  },
  { href: "#doa", label: "Doa", id: "doa", settingKey: "show_section_doa" },
  {
    href: "#gift",
    label: "Hadiah",
    id: "gift",
    settingKey: "show_section_gift",
  },
  { href: "#rsvp", label: "RSVP", id: "rsvp", settingKey: "show_section_rsvp" },
  {
    href: "#appreciation",
    label: "Penutup",
    id: "appreciation",
    alwaysShow: true,
  },
];

function StickyNav({
  visible,
  sectionFlags,
}: {
  visible: boolean;
  sectionFlags: Record<string, string>;
}) {
  const [activeId, setActiveId] = useState<string>("profile");

  // Filter nav items berdasarkan settings
  const navItems = useMemo(
    () =>
      ALL_NAV_ITEMS.filter((item) => {
        if (item.alwaysShow) return true;
        if (!item.settingKey) return true;
        return sectionFlags[item.settingKey] !== "0";
      }),
    [sectionFlags],
  );

  useEffect(() => {
    if (!visible) return;

    // Tunggu DOM sections selesai render setelah cover dismiss
    const setup = () => {
      const getActive = () => {
        const mid = window.innerHeight * 0.4;
        let current = "profile";
        for (const { id } of navItems) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= mid) current = id;
        }
        setActiveId(current);
      };

      getActive();
      window.addEventListener("scroll", getActive, { passive: true });
      return () => window.removeEventListener("scroll", getActive);
    };

    const timer = setTimeout(setup, 800);
    return () => clearTimeout(timer);
  }, [visible, navItems]);

  if (!visible) return null;

  return (
    <nav
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex justify-center px-2 py-1.5"
      style={{
        background: "rgba(var(--rgb-dark),0.94)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(var(--rgb-primary),0.25)",
        borderRadius: "999px",
        boxShadow:
          "0 8px 32px rgba(0,0,0,0.35), 0 0 0 1px rgba(var(--rgb-primary),0.1)",
        whiteSpace: "nowrap",
        maxWidth: "calc(100vw - 24px)",
      }}
    >
      <ul className="flex items-center gap-0.5">
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative flex items-center justify-center px-2.5 py-1 rounded-full transition-all duration-300 font-sans tracking-wide"
                style={{
                  textDecoration: "none",
                  fontSize: "clamp(9px, 2.2vw, 11px)",
                  color: isActive
                    ? "#ffffff"
                    : "rgba(var(--rgb-primary-light),0.45)",
                  background: isActive
                    ? "rgba(var(--rgb-primary),0.55)"
                    : "transparent",
                  fontWeight: isActive ? 700 : 400,
                  letterSpacing: "0.04em",
                }}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function WeddingPageClient() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [contentReady, setContentReady] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  // Guard agar handleOpenInvitation tidak bisa dipanggil lebih dari sekali
  const openedRef = useRef(false);
  const [sectionFlags, setSectionFlags] = useState<Record<string, string>>({});
  const [introData, setIntroData] = useState({
    brideName: "Mona",
    groomName: "Bana",
    brideTribe: "Minang",
    groomTribe: "Sasak",
  });
  const [hashtag, setHashtag] = useState<string>("#BanaMona");
  const [musicCredit, setMusicCredit] = useState<string>("");
  const [profileBgUrl, setProfileBgUrl] = useState<string>(
    "/images/bg-mempelai.jpg",
  );
  const [appreciationPhotoUrl, setAppreciationPhotoUrl] = useState<string>("");
  const [coverSettings, setCoverSettings] = useState<{
    brideNick: string;
    groomNick: string;
    weddingDate: string;
    ornamentKey: string;
  } | null>(null);
  const [templateConfig, setTemplateConfig] = useState({
    ornamentStyle: "classic",
    petalIntensity: "medium",
    sectionOrnament: "corner",
  });
  const contentRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioPlayerHandle>(null);

  // Fetch settings sekali saat mount — untuk section visibility + data intro
  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        setSectionFlags(s);
        setIntroData({
          brideName: s.bride_nickname || "Mona",
          groomName: s.groom_nickname || "Bana",
          brideTribe: s.bride_tribe || "Minang",
          groomTribe: s.groom_tribe || "Sasak",
        });
        setHashtag(s.wedding_hashtag || "#BanaMona");
        setMusicCredit(s.music_credit || "");
        setProfileBgUrl(s.profile_bg_url || "/images/bg-mempelai.jpg");
        setAppreciationPhotoUrl(s.appreciation_photo_url || "");
        setCoverSettings({
          brideNick: s.bride_nickname || "Mona",
          groomNick: s.groom_nickname || "Bana",
          weddingDate:
            s.wedding_day && s.wedding_date
              ? `${s.wedding_day}, ${s.wedding_date}`
              : "Jum'at, 11 Desember 2026",
          ornamentKey: s.ornament_style || "classic",
        });
        setTemplateConfig({
          ornamentStyle: s.ornament_style || "classic",
          petalIntensity: s.petal_intensity || "medium",
          sectionOrnament: s.section_ornament || "corner",
        });
      })
      .catch(() => setSectionFlags({}));
  }, []);

  // null = belum selesai fetch, default tampilkan semua (hindari flicker)
  const show = (key: string) => sectionFlags[key] !== "0";

  // Hitung variant alternating berdasarkan sections yang benar-benar visible.
  // show() di-inline agar tidak ada stale closure risk.
  const variants = useMemo(() => {
    type V = "light" | "dark";
    const isVisible = (key: string) => sectionFlags[key] !== "0";

    const sections: { id: string; visible: boolean }[] = [
      { id: "ayat", visible: isVisible("show_section_ayat") },
      { id: "profile", visible: true },
      { id: "acara", visible: true },
      { id: "map", visible: isVisible("show_section_map") },
      { id: "kisah", visible: isVisible("show_section_kisah") },
      { id: "galeri", visible: isVisible("show_section_galeri") },
      { id: "doa", visible: isVisible("show_section_doa") },
      { id: "gift", visible: isVisible("show_section_gift") },
      { id: "rsvp", visible: isVisible("show_section_rsvp") },
      { id: "countdown", visible: isVisible("show_section_countdown") },
      { id: "appreciation", visible: true },
      { id: "adab", visible: isVisible("show_section_adab") },
    ];
    let idx = 0;
    const map: Record<string, V> = {};
    for (const s of sections) {
      if (s.visible) {
        map[s.id] = idx % 2 === 0 ? "light" : "dark";
        idx++;
      }
    }
    return map;
  }, [sectionFlags]);

  const handleOpenInvitation = () => {
    if (openedRef.current) return; // jangan trigger dua kali
    openedRef.current = true;
    // Panggil play lagi di sini sebagai fallback (untuk env yang izinkan setelah gesture)
    audioRef.current?.playOnOpen();
    // Tampilkan layar intro
    setShowIntro(true);
  };

  // Dipanggil LANGSUNG saat klik tombol (masih dalam user gesture) — untuk audio
  const handlePlayAudio = () => {
    if (openedRef.current) return; // sudah pernah klik, jangan play ulang
    audioRef.current?.playOnOpen();
  };

  // Dipanggil setelah animasi WeddingIntro selesai
  const handleIntroDone = () => {
    setShowIntro(false);
    setInvitationOpened(true);
    // Tunggu 0.6 detik biar scroll smooth dulu, baru render konten
    setTimeout(() => {
      setContentReady(true);
      requestAnimationFrame(() => {
        contentRef.current?.scrollIntoView({ behavior: "smooth" });
      });
    }, 600);
  };

  return (
    <>
      {/* Cover Section — fixed overlay, akan dismiss saat dibuka */}
      <Suspense
        fallback={
          <div
            className="fixed inset-0 z-50"
            style={{ background: "var(--gradient-dark)" }}
          />
        }
      >
        <CoverSection
          onOpen={handleOpenInvitation}
          onOpenImmediate={handlePlayAudio}
          brideNick={coverSettings?.brideNick}
          groomNick={coverSettings?.groomNick}
          weddingDate={coverSettings?.weddingDate}
          ornamentKey={coverSettings?.ornamentKey}
          settingsReady={coverSettings !== null}
        />
      </Suspense>

      {/* Layar intro suku — muncul setelah cover, sebelum konten */}
      {showIntro && (
        <WeddingIntro
          brideName={introData.brideName}
          groomName={introData.groomName}
          brideTribe={introData.brideTribe}
          groomTribe={introData.groomTribe}
          hashtag={hashtag}
          bgPhotoUrl={appreciationPhotoUrl}
          onDone={handleIntroDone}
        />
      )}

      {/* Sticky Navigation — hanya tampil setelah undangan dibuka */}
      <StickyNav visible={invitationOpened} sectionFlags={sectionFlags} />

      {/* Floating Audio Player */}
      <AudioPlayer ref={audioRef} src="/audio/background-music.mp3" />

      {/* Kelopak bunga melayang — kepadatan dari settings petal_intensity */}
      {(() => {
        const petalCfg = getPetalIntensity(templateConfig.petalIntensity);
        if (petalCfg.count === 0) return null;
        return (
          <FloatingPetals
            count={petalCfg.count}
            sizeMin={petalCfg.sizeMin}
            sizeMax={petalCfg.sizeMax}
            mode="fixed"
          />
        );
      })()}

      {/* ── Fixed background layer — hanya tampil setelah undangan dibuka ── */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          backgroundImage: `url('${profileBgUrl}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: invitationOpened ? 0.5 : 0,
          transition: "opacity 1s ease",
          pointerEvents: "none",
        }}
      />

      {/* ──────────────────────────────────────
          Konten utama undangan
          —————————————————————————————————— */}
      <main
        ref={contentRef}
        className="w-full"
        style={{
          position: "relative",
          zIndex: 1,
          visibility: contentReady ? "visible" : "hidden",
          opacity: contentReady ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      >
        {/* Ayat Suci */}
        {show("show_section_ayat") && (
          <AyatSection variant={variants["ayat"] ?? "light"} />
        )}

        {/* Profile Mempelai — selalu tampil */}
        <BrideGroomSection variant={variants["profile"] ?? "dark"} />

        {/* Detail Acara — selalu tampil */}
        <EventSection variant={variants["acara"] ?? "light"} />

        {/* Peta Lokasi */}
        {show("show_section_map") && (
          <MapSection variant={variants["map"] ?? "dark"} />
        )}

        {/* Kisah Cinta */}
        {show("show_section_kisah") && (
          <LoveStorySection variant={variants["kisah"] ?? "light"} />
        )}

        {/* Galeri Foto */}
        {show("show_section_galeri") && (
          <GallerySection variant={variants["galeri"] ?? "dark"} />
        )}

        {/* Doa Mempelai */}
        {show("show_section_doa") && (
          <DoaSection variant={variants["doa"] ?? "light"} />
        )}

        {/* Wedding Gift */}
        {show("show_section_gift") && (
          <WeddingGiftSection variant={variants["gift"] ?? "dark"} />
        )}

        {/* RSVP & Ucapan */}
        {show("show_section_rsvp") && (
          <RSVPSection variant={variants["rsvp"] ?? "light"} />
        )}

        {/* Hitung Mundur */}
        {show("show_section_countdown") && (
          <CountdownSection variant={variants["countdown"] ?? "dark"} />
        )}

        {/* Ucapan Terima Kasih — selalu tampil */}
        <AppreciationSection variant={variants["appreciation"] ?? "light"} />

        {/* Adab Walimah */}
        {show("show_section_adab") && (
          <AdabWalimahSection variant={variants["adab"] ?? "dark"} />
        )}

        {/* Footer */}
        <Footer
          hashtag={hashtag}
          brideNick={introData.brideName}
          groomNick={introData.groomName}
          weddingDate={sectionFlags?.wedding_date}
          musicCredit={musicCredit}
        />
      </main>
    </>
  );
}
