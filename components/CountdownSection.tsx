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

  const boxBg = isLight
    ? "rgba(var(--rgb-primary),0.07)"
    : "rgba(var(--rgb-dark),0.85)";
  const boxBorder = isLight
    ? "rgba(var(--rgb-primary),0.25)"
    : "rgba(var(--rgb-primary),0.50)";
  const boxShadow = isLight
    ? "0 4px 16px rgba(var(--rgb-dark-mid),0.08)"
    : "0 4px 20px rgba(0,0,0,0.30)";
  const numColor = isLight
    ? "var(--color-dark-mid)"
    : "var(--color-primary-light)";
  const lblColor = isLight
    ? "var(--color-primary)"
    : "rgba(var(--rgb-primary-light),0.70)";
  const sepColor = isLight
    ? "var(--color-primary)"
    : "var(--color-primary-light)";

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
          style={{ color: numColor }}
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
    <div className="flex items-center justify-center gap-3 sm:gap-6">
      {units.map(({ label, value }, i) => (
        <div key={label} className="flex items-center gap-3 sm:gap-6">
          <div className="flex flex-col items-center">
            {/* Flip-style box */}
            <div
              className="relative w-[72px] h-[72px] sm:w-24 sm:h-24 flex items-center justify-center rounded-2xl font-heading font-bold text-3xl sm:text-4xl select-none"
              style={{
                background: boxBg,
                border: `1px solid ${boxBorder}`,
                boxShadow,
                color: numColor,
                letterSpacing: "-1px",
              }}
            >
              {/* Top highlight strip */}
              <div
                className="absolute top-0 left-0 right-0 h-1/2 rounded-t-2xl pointer-events-none"
                style={{ background: "rgba(255,255,255,0.04)" }}
              />
              {/* Separator line */}
              <div
                className="absolute left-0 right-0 pointer-events-none"
                style={{
                  top: "50%",
                  height: "1px",
                  background: `rgba(${isLight ? "var(--rgb-primary)" : "255,255,255"},0.12)`,
                }}
              />
              {String(value).padStart(2, "0")}
            </div>
            <span
              className="font-sans text-xs mt-2 tracking-widest uppercase font-medium"
              style={{ color: lblColor }}
            >
              {label}
            </span>
          </div>

          {/* Separator */}
          {i < 3 && (
            <span
              className="font-heading text-3xl sm:text-4xl font-bold mb-6 select-none"
              style={{ color: sepColor, opacity: 0.7 }}
            >
              :
            </span>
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
