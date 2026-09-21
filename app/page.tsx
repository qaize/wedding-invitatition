"use client";

// app/page.tsx
// Halaman utama — merakit semua section undangan pernikahan
// Tema: Soft Blue Elegance

import { useState, useEffect, useRef, Suspense, useMemo } from "react";
import dynamic from "next/dynamic";
import type { AudioPlayerHandle } from "@/components/AudioPlayer";
import FloatingPetals from "@/components/FloatingPetals";

const WeddingIntro = dynamic(() => import("@/components/WeddingIntro"), { ssr: false });

// Lazy-load komponen besar agar performa optimal
const CoverSection     = dynamic(() => import("@/components/CoverSection"), {
  ssr: false,
  loading: () => null,
});
const AudioPlayer      = dynamic(() => import("@/components/AudioPlayer"), {
  ssr: false,
});
const BrideGroomSection  = dynamic(() => import("@/components/BrideGroomSection"));
const EventSection       = dynamic(() => import("@/components/EventSection"));
const LoveStorySection   = dynamic(() => import("@/components/LoveStorySection"));
const GallerySection     = dynamic(() => import("@/components/GallerySection"));
const DoaSection         = dynamic(() => import("@/components/DoaSection"));
const WeddingGiftSection = dynamic(() => import("@/components/WeddingGiftSection"));
const RSVPSection        = dynamic(() => import("@/components/RSVPSection"), {
  ssr: false,
});

// Footer sederhana
function Footer({ hashtag }: { hashtag?: string }) {
  return (
    <footer
      className="py-10 px-4 text-center"
      style={{ background: "#0F2340" }}
    >
      <p className="font-script text-blue-300 text-3xl mb-2">Mona &amp; Bana</p>
      <p className="font-sans text-blue-100/40 text-xs tracking-widest uppercase mb-4">
        11 Desember 2026
      </p>
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="h-px w-12 bg-blue-400/30" />
        <span className="text-blue-300/40 text-xs">✦</span>
        <div className="h-px w-12 bg-blue-400/30" />
      </div>
      <p className="font-serif text-blue-100/30 text-xs italic max-w-xs mx-auto">
        "Dan nikahkanlah orang-orang yang masih membujang di antara kamu, dan juga
        orang-orang yang layak dari hamba sahayamu." — Q.S. An-Nur: 32
      </p>
      {hashtag && (
        <p className="font-sans text-blue-300/40 text-sm tracking-widest mt-6">
          {hashtag}
        </p>
      )}
      <p className="font-sans text-blue-100/20 text-xs mt-4">
        Made with ♥ for Mona &amp; Bana
      </p>
    </footer>
  );
}

// Semua nav items — akan difilter berdasarkan settings
const ALL_NAV_ITEMS = [
  { href: "#profile", label: "Mempelai", id: "profile",  alwaysShow: true  },
  { href: "#acara",   label: "Acara",    id: "acara",    alwaysShow: true  },
  { href: "#kisah",   label: "Kisah",    id: "kisah",    settingKey: "show_section_kisah"  },
  { href: "#galeri",  label: "Galeri",   id: "galeri",   settingKey: "show_section_galeri" },
  { href: "#doa",     label: "Doa",      id: "doa",      settingKey: "show_section_gift"   },
  { href: "#gift",    label: "Hadiah",   id: "gift",     settingKey: "show_section_gift"   },
  { href: "#rsvp",    label: "RSVP",     id: "rsvp",     settingKey: "show_section_rsvp"   },
];

function StickyNav({ visible }: { visible: boolean }) {
  const [activeId, setActiveId] = useState<string>("profile");
  const [sectionFlags, setSectionFlags] = useState<Record<string, string>>({});

  // Fetch section visibility flags satu kali
  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => setSectionFlags(data.settings ?? {}))
      .catch(() => {});
  }, []);

  // Filter nav items berdasarkan settings
  const navItems = useMemo(() => ALL_NAV_ITEMS.filter((item) => {
    if (item.alwaysShow) return true;
    if (!item.settingKey) return true;
    return sectionFlags[item.settingKey] !== "0";
  }), [sectionFlags]);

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
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex justify-center px-3 py-2"
      style={{
        background:     "rgba(15,35,64,0.92)",
        backdropFilter: "blur(16px)",
        border:         "1px solid rgba(74,144,217,0.25)",
        borderRadius:   "999px",
        boxShadow:      "0 8px 32px rgba(0,0,0,0.35), 0 0 0 1px rgba(74,144,217,0.1)",
        whiteSpace:     "nowrap",
      }}
    >
      <ul className="flex items-center gap-1 sm:gap-2">
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-full transition-all duration-300 font-sans text-xs tracking-wider inline-block"
                style={{
                  textDecoration: "none",
                  color:      isActive ? "#93C5FD" : "rgba(147,197,253,0.45)",
                  background: isActive ? "rgba(74,144,217,0.18)" : "transparent",
                  fontWeight: isActive ? 600 : 400,
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: "#4A90D9" }}
                  />
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function WeddingPage() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [showIntro, setShowIntro]               = useState(false);
  const [sectionFlags, setSectionFlags] = useState<Record<string, string> | null>(null);
  const [introData, setIntroData] = useState({
    brideName:  "Mona",
    groomName:  "Bana",
    brideTribe: "Minang",
    groomTribe: "Sasak",
  });
  const [hashtag, setHashtag] = useState<string>("#BanaMona");
  const contentRef  = useRef<HTMLDivElement>(null);
  const audioRef    = useRef<AudioPlayerHandle>(null);

  // Fetch settings sekali saat mount — untuk section visibility + data intro
  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        setSectionFlags(s);
        setIntroData({
          brideName:  s.bride_nickname || "Mona",
          groomName:  s.groom_nickname || "Bana",
          brideTribe: s.bride_tribe    || "Minang",
          groomTribe: s.groom_tribe    || "Sasak",
        });
        setHashtag(s.wedding_hashtag || "#BanaMona");
      })
      .catch(() => setSectionFlags({}));
  }, []);

  // null = belum selesai fetch, default tampilkan semua (hindari flicker)
  const show = (key: string) => sectionFlags === null || sectionFlags[key] !== "0";

  // Hitung variant alternating berdasarkan sections yang benar-benar visible.
  // show() di-inline agar tidak ada stale closure risk.
  const variants = useMemo(() => {
    type V = "light" | "dark";
    const isVisible = (key: string) =>
      sectionFlags === null || sectionFlags[key] !== "0";

    const sections: { id: string; visible: boolean }[] = [
      { id: "profile", visible: true },
      { id: "acara",   visible: true },
      { id: "kisah",   visible: isVisible("show_section_kisah")  },
      { id: "galeri",  visible: isVisible("show_section_galeri") },
      { id: "doa",     visible: isVisible("show_section_gift")   },
      { id: "gift",    visible: isVisible("show_section_gift")   },
      { id: "rsvp",    visible: isVisible("show_section_rsvp")   },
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
    // Panggil play TEPAT saat user gesture (klik tombol) masih aktif
    audioRef.current?.playOnOpen();
    // Tampilkan layar intro suku dulu
    setShowIntro(true);
  };

  // Dipanggil setelah animasi WeddingIntro selesai
  const handleIntroDone = () => {
    setShowIntro(false);
    setInvitationOpened(true);
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <>
      {/* Cover Section — fixed overlay, akan dismiss saat dibuka */}
      <Suspense fallback={null}>
        <CoverSection onOpen={handleOpenInvitation} />
      </Suspense>

      {/* Layar intro suku — muncul setelah cover, sebelum konten */}
      {showIntro && (
        <WeddingIntro
          brideName={introData.brideName}
          groomName={introData.groomName}
          brideTribe={introData.brideTribe}
          groomTribe={introData.groomTribe}
          onDone={handleIntroDone}
        />
      )}

      {/* Sticky Navigation — hanya tampil setelah undangan dibuka */}
      <StickyNav visible={invitationOpened} />

      {/* Floating Audio Player */}
      <AudioPlayer
        ref={audioRef}
        src="/audio/background-music.mp3"
      />

      {/* Kelopak bunga melayang — background konten */}
      <FloatingPetals count={14} mode="fixed" />

      {/* ──────────────────────────────────────
          Konten utama undangan
          —————————————————————————————————— */}
      <main
        ref={contentRef}
        className="w-full pb-24"
        style={{
          visibility: invitationOpened ? "visible" : "hidden",
          opacity:    invitationOpened ? 1 : 0,
        }}
      >
        {/* Profile Mempelai — selalu tampil */}
        <BrideGroomSection variant={variants["profile"] ?? "light"} />

        {/* Detail Acara — selalu tampil */}
        <EventSection variant={variants["acara"] ?? "dark"} />

        {/* Kisah Cinta */}
        {show("show_section_kisah") && <LoveStorySection variant={variants["kisah"] ?? "light"} />}

        {/* Galeri Foto */}
        {show("show_section_galeri") && <GallerySection variant={variants["galeri"] ?? "dark"} />}

        {/* Doa Mempelai */}
        {show("show_section_gift") && <DoaSection variant={variants["doa"] ?? "light"} />}

        {/* Wedding Gift */}
        {show("show_section_gift") && <WeddingGiftSection variant={variants["gift"] ?? "dark"} />}

        {/* RSVP & Ucapan */}
        {show("show_section_rsvp") && <RSVPSection variant={variants["rsvp"] ?? "light"} />}

        {/* Footer */}
        <Footer hashtag={hashtag} />
      </main>
    </>
  );
}
