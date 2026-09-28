"use client";

// components/CountdownSection.tsx
// Section khusus countdown menuju hari pernikahan

import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";
import {
  type SectionVariant,
  SECTION_BG,
  SECTION_COLORS,
} from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

// ──────────────────────────────────────────────
// Countdown Timer
// ──────────────────────────────────────────────
function CountdownTimer({
  dateIso,
  variant,
}: {
  dateIso: string;
  variant: SectionVariant;
}) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);
  const [isPast, setIsPast] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date(`${dateIso}T08:00:00+07:00`);
    const tick = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsPast(true);
        return;
      }
      setIsPast(false);
      setTimeLeft({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff % 86_400_000) / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1_000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [dateIso]);

  if (!mounted) return null;

  const isLight = variant === "light";

  const boxBorder = isLight
    ? "rgba(var(--rgb-primary),0.20)"
    : "rgba(var(--rgb-primary-light),0.25)";
  const lblColor = isLight
    ? "var(--color-primary)"
    : "rgba(var(--rgb-primary-light),0.70)";

  const units = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  if (isPast) {
    return (
      <div className="flex flex-col items-center gap-3 py-8">
        <FaHeart
          className="text-4xl animate-pulse"
          style={{ color: "var(--color-primary)" }}
        />
        <p
          className="font-script text-3xl sm:text-4xl"
          style={{ color: isLight ? "var(--color-dark-mid)" : "var(--color-primary-light)" }}
        >
          Hari yang Dinantikan
        </p>
        <p
          className="font-sans text-sm italic"
          style={{ color: lblColor }}
        >
          Semoga menjadi pernikahan yang penuh berkah ✨
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-5">
      {units.map(({ label, value }, i) => (
        <div key={label} className="flex items-center gap-2 sm:gap-5">
          <div className="flex flex-col items-center">
            {/* Box angka — elegant glass style */}
            <div
              className="relative flex items-center justify-center select-none"
              style={{
                width:        "clamp(58px, 17vw, 84px)",
                height:       "clamp(64px, 19vw, 92px)",
                borderRadius: "16px",
                background:   isLight
                  ? "rgba(255,255,255,0.85)"
                  : "rgba(255,255,255,0.06)",
                border:       `1px solid ${boxBorder}`,
                boxShadow:    isLight
                  ? "0 2px 20px rgba(var(--rgb-primary),0.12), inset 0 1px 0 rgba(255,255,255,0.9)"
                  : "0 2px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            >
              {/* Inner glow top */}
              <div
                className="absolute top-0 left-0 right-0 pointer-events-none"
                style={{
                  height:           "50%",
                  borderRadius:     "16px 16px 0 0",
                  background:       isLight
                    ? "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, transparent 100%)"
                    : "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 100%)",
                }}
              />
              {/* Separator line tengah */}
              <div
                className="absolute left-3 right-3 pointer-events-none"
                style={{
                  top:        "50%",
                  height:     "1px",
                  background: isLight
                    ? "rgba(var(--rgb-primary),0.10)"
                    : "rgba(255,255,255,0.07)",
                }}
              />
              {/* Angka — pakai Cormorant Garamond agar elegan */}
              <span
                style={{
                  fontFamily:    "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                  fontSize:      "clamp(1.6rem, 5.5vw, 2.4rem)",
                  fontWeight:    600,
                  letterSpacing: "-0.02em",
                  lineHeight:    1,
                  color:         isLight
                    ? "var(--color-dark-mid)"
                    : "var(--color-primary-light)",
                  textShadow:    isLight
                    ? "0 1px 0 rgba(255,255,255,0.8)"
                    : "0 0 20px rgba(var(--rgb-primary-light),0.4)",
                }}
              >
                {String(value).padStart(2, "0")}
              </span>
            </div>

            {/* Label — spaced caps tipis */}
            <span
              style={{
                fontFamily:    "'Cinzel', 'Cormorant Garamond', serif",
                fontSize:      "clamp(7px, 1.8vw, 10px)",
                fontWeight:    400,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginTop:     "10px",
                color:         lblColor,
                opacity:       0.85,
              }}
            >
              {label}
            </span>
          </div>

          {/* Separator — titik dua elegan */}
          {i < 3 && (
            <div
              className="flex flex-col gap-1.5 mb-6"
              style={{ flexShrink: 0 }}
            >
              <span
                className="block rounded-full"
                style={{
                  width:      "clamp(4px, 1.2vw, 6px)",
                  height:     "clamp(4px, 1.2vw, 6px)",
                  background: isLight
                    ? "var(--color-primary)"
                    : "var(--color-primary-light)",
                  opacity:    0.6,
                  boxShadow:  isLight
                    ? "0 0 6px rgba(var(--rgb-primary),0.5)"
                    : "0 0 8px rgba(var(--rgb-primary-light),0.6)",
                }}
              />
              <span
                className="block rounded-full"
                style={{
                  width:      "clamp(4px, 1.2vw, 6px)",
                  height:     "clamp(4px, 1.2vw, 6px)",
                  background: isLight
                    ? "var(--color-primary)"
                    : "var(--color-primary-light)",
                  opacity:    0.6,
                  boxShadow:  isLight
                    ? "0 0 6px rgba(var(--rgb-primary),0.5)"
                    : "0 0 8px rgba(var(--rgb-primary-light),0.6)",
                }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────
// Main Component
// ──────────────────────────────────────────────
export default function CountdownSection({
  variant = "dark",
}: {
  variant?: SectionVariant;
}) {
  const [raw, setRaw] = useState<Record<string, string> | null>(null);
  const c = SECTION_COLORS[variant];

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => setRaw(data.settings ?? {}))
      .catch(() => setRaw({}));
  }, []);

  const get = (key: string, fallback: string) => raw?.[key] ?? fallback;

  const dateIso = get("wedding_date_iso", "2026-12-11");
  const weddingDate = get("wedding_date", "11 Desember 2026");
  const weddingDay = get("wedding_day", "Jum'at");
  const brideNick = get("bride_nickname", "Mona");
  const groomNick = get("groom_nickname", "Bana");

  return (
    <section
      id="countdown"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer
        config={getSectionOrnament("corner")}
        variant={variant}
      />

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary),0.08)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-primary) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Section header */}
        <ScrollReveal direction="up" duration={0.85} className="mb-10">
          <p
            className="font-sans text-xs tracking-[0.4em] uppercase mb-3"
            style={{ color: c.label }}
          >
            Menghitung Hari
          </p>
          <h2
            className="font-script mb-2"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 4rem)",
              color: c.titleScript,
            }}
          >
            Hitung Mundur
          </h2>
          <p
            className="font-sans text-sm mt-3 mb-4"
            style={{ color: c.subtitle }}
          >
            {weddingDay}, {weddingDate}
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <FaHeart
              className="text-sm"
              style={{ color: c.dividerIcon }}
            />
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
        </ScrollReveal>

        {/* Countdown */}
        <ScrollReveal direction="up" duration={0.9} className="mb-10">
          <CountdownTimer dateIso={dateIso} variant={variant} />
        </ScrollReveal>

        {/* Caption bawah */}
        <ScrollReveal direction="up" duration={1.0}>
          <p
            className="font-serif text-sm italic max-w-xs mx-auto"
            style={{ color: c.subtitle }}
          >
            Menuju hari bahagia{" "}
            <span style={{ color: c.dividerIcon }}>{brideNick}</span>
            {" & "}
            <span style={{ color: c.dividerIcon }}>{groomNick}</span>
          </p>
          <FaHeart
            className="text-base mx-auto mt-4 animate-pulse"
            style={{ color: c.dividerIcon, opacity: 0.6 }}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
