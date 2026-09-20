"use client";

// app/page.tsx
// Halaman utama — merakit semua section undangan pernikahan
// Tema: Soft Blue Elegance

import { useState, useRef, Suspense } from "react";
import dynamic from "next/dynamic";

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
const WeddingGiftSection = dynamic(() => import("@/components/WeddingGiftSection"));
const RSVPSection        = dynamic(() => import("@/components/RSVPSection"), {
  ssr: false,
});

// Footer sederhana
function Footer() {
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
      <p className="font-sans text-blue-100/20 text-xs mt-6">
        Made with ♥ for Mona &amp; Bana
      </p>
    </footer>
  );
}

// Tombol navigasi scroll anchor (sticky nav kecil setelah cover dibuka)
const NAV_ITEMS = [
  { href: "#profile", label: "Mempelai" },
  { href: "#acara",   label: "Acara" },
  { href: "#kisah",   label: "Kisah" },
  { href: "#galeri",  label: "Galeri" },
  { href: "#gift",    label: "Hadiah" },
  { href: "#rsvp",    label: "RSVP" },
];

function StickyNav({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-30 flex justify-center px-4 py-2"
      style={{
        background: "rgba(15,35,64,0.92)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid rgba(74,144,217,0.2)",
      }}
    >
      <ul className="flex items-center gap-1 sm:gap-3">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="font-sans text-xs tracking-wider px-3 py-1.5 transition-colors duration-200 text-blue-200/60 hover:text-blue-300"
              style={{ textDecoration: "none" }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function WeddingPage() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [audioAutoPlay, setAudioAutoPlay] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleOpenInvitation = () => {
    setInvitationOpened(true);
    setAudioAutoPlay(true);
    // Smooth scroll ke konten setelah cover hilang
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 700);
  };

  return (
    <>
      {/* Cover Section — fixed overlay, akan dismiss saat dibuka */}
      <Suspense fallback={null}>
        <CoverSection onOpen={handleOpenInvitation} />
      </Suspense>

      {/* Sticky Navigation — hanya tampil setelah undangan dibuka */}
      <StickyNav visible={invitationOpened} />

      {/* Floating Audio Player */}
      <AudioPlayer
        src="/audio/background-music.mp3"
        autoPlay={audioAutoPlay}
      />

      {/* ──────────────────────────────────────
          Konten utama undangan
          —————————————————————————————————— */}
      <main
        ref={contentRef}
        className={`w-full${invitationOpened ? " pt-9" : ""}`}
      >
        {/* Profile Mempelai */}
        <BrideGroomSection />

        {/* Detail Acara */}
        <EventSection />

        {/* Kisah Cinta */}
        <LoveStorySection />

        {/* Galeri Foto */}
        <GallerySection />

        {/* Wedding Gift */}
        <WeddingGiftSection />

        {/* RSVP & Ucapan */}
        <RSVPSection />

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}
