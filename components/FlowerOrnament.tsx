"use client";
// components/FlowerOrnament.tsx
// Ornamen bunga SVG dekoratif — tersedia dalam beberapa posisi sudut
// Soft Blue Elegance — palet variant dipetakan ke biru

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Position = "top-left" | "top-right" | "bottom-left" | "bottom-right";
type Size = "sm" | "md" | "lg";
type Variant = "gold" | "burgundy" | "white" | "blue" | "navy";

interface FlowerOrnamentProps {
  position: Position;
  size?: Size;
  variant?: Variant;
  animate?: boolean;
  className?: string;
}

export default function FlowerOrnament({
  position,
  size = "md",
  variant = "gold",
  animate = true,
  className = "",
}: FlowerOrnamentProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const sizes = { sm: 60, md: 100, lg: 150 };
  const px = sizes[size];

  // Palet warna — semua variant dipetakan ke CSS variables tema
  // sehingga ornamen selalu selaras dengan warna yang dipilih admin.
  const colors = {
    gold:     { primary: "var(--color-primary-light)", secondary: "var(--color-soft-mid)",   accent: "var(--color-primary)" },
    burgundy: { primary: "var(--color-dark-mid)",      secondary: "var(--color-dark-light)", accent: "var(--color-dark)"    },
    white:    { primary: "#FFFFFF",                    secondary: "var(--color-soft-mid)",   accent: "var(--color-primary-light)" },
    blue:     { primary: "var(--color-primary-light)", secondary: "var(--color-soft-mid)",   accent: "var(--color-primary)" },
    navy:     { primary: "var(--color-dark-light)",    secondary: "var(--color-dark-mid)",   accent: "var(--color-dark)"    },
  };
  const c = colors[variant] ?? colors.gold;

  // Rotasi berdasarkan posisi sudut
  const rotations = {
    "top-left":     0,
    "top-right":    90,
    "bottom-right": 180,
    "bottom-left":  270,
  };

  const posClasses = {
    "top-left":     "top-0 left-0",
    "top-right":    "top-0 right-0",
    "bottom-left":  "bottom-0 left-0",
    "bottom-right": "bottom-0 right-0",
  };

  const Wrapper = animate ? motion.div : "div" as any;
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, scale: 0.8 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        transition: { duration: 1, ease: "easeOut" },
      }
    : {};

  if (!mounted) return null;

  return (
    <Wrapper
      {...wrapperProps}
      className={`absolute pointer-events-none select-none ${posClasses[position]} ${className}`}
      style={{ width: px, height: px }}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: `rotate(${rotations[position]}deg)` }}
      >
        {/* Ranting utama */}
        <path d="M5 95 Q30 70 50 50" stroke={c.primary} strokeWidth="1.5" fill="none" opacity="0.8"/>
        <path d="M5 95 Q20 60 45 40" stroke={c.secondary} strokeWidth="1" fill="none" opacity="0.5"/>

        {/* Daun-daun */}
        <ellipse cx="25" cy="72" rx="8" ry="4" fill={c.primary} opacity="0.6"
          transform="rotate(-45 25 72)"/>
        <ellipse cx="35" cy="60" rx="7" ry="3.5" fill={c.secondary} opacity="0.5"
          transform="rotate(-30 35 60)"/>
        <ellipse cx="18" cy="80" rx="6" ry="3" fill={c.accent} opacity="0.4"
          transform="rotate(-60 18 80)"/>

        {/* Bunga utama */}
        <g transform="translate(50,50)">
          {[0,60,120,180,240,300].map((deg, i) => (
            <ellipse
              key={i}
              cx={Math.cos((deg * Math.PI) / 180) * 8}
              cy={Math.sin((deg * Math.PI) / 180) * 8}
              rx="5" ry="3"
              fill={i % 2 === 0 ? c.primary : c.secondary}
              opacity="0.85"
              transform={`rotate(${deg} ${Math.cos((deg * Math.PI) / 180) * 8} ${Math.sin((deg * Math.PI) / 180) * 8})`}
            />
          ))}
          <circle cx="0" cy="0" r="4" fill={c.accent} opacity="0.9"/>
          <circle cx="0" cy="0" r="2" fill={c.secondary} opacity="1"/>
        </g>

        {/* Bunga kecil 1 */}
        <g transform="translate(30,45)">
          {[0,72,144,216,288].map((deg, i) => (
            <ellipse
              key={i}
              cx={Math.cos((deg * Math.PI) / 180) * 5}
              cy={Math.sin((deg * Math.PI) / 180) * 5}
              rx="3.5" ry="2"
              fill={i % 2 === 0 ? c.secondary : c.primary}
              opacity="0.75"
              transform={`rotate(${deg} ${Math.cos((deg * Math.PI) / 180) * 5} ${Math.sin((deg * Math.PI) / 180) * 5})`}
            />
          ))}
          <circle cx="0" cy="0" r="2.5" fill={c.accent} opacity="0.9"/>
        </g>

        {/* Bunga kecil 2 */}
        <g transform="translate(62,35)">
          {[0,72,144,216,288].map((deg, i) => (
            <ellipse
              key={i}
              cx={Math.cos((deg * Math.PI) / 180) * 4}
              cy={Math.sin((deg * Math.PI) / 180) * 4}
              rx="3" ry="1.8"
              fill={i % 2 === 0 ? c.primary : c.secondary}
              opacity="0.7"
              transform={`rotate(${deg} ${Math.cos((deg * Math.PI) / 180) * 4} ${Math.sin((deg * Math.PI) / 180) * 4})`}
            />
          ))}
          <circle cx="0" cy="0" r="2" fill={c.secondary} opacity="0.9"/>
        </g>

        {/* Titik-titik dekoratif */}
        <circle cx="15" cy="88" r="1.5" fill={c.primary} opacity="0.5"/>
        <circle cx="42" cy="32" r="1" fill={c.secondary} opacity="0.6"/>
        <circle cx="68" cy="22" r="1.2" fill={c.accent} opacity="0.5"/>
        <circle cx="8" cy="75" r="1" fill={c.primary} opacity="0.4"/>
      </svg>
    </Wrapper>
  );
}
