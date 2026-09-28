"use client";

// components/FloatingPetals.tsx
// Floating / falling flower petals background animation
// Tema: Soft Blue Elegance — kelopak semi-transparan biru

import { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: number;       // % dari kiri
  delay: number;      // detik
  duration: number;   // detik
  size: number;       // px
  opacity: number;
  rotate: number;     // derajat awal
  rotateEnd: number;  // derajat akhir (dibuat saat generate agar stabil)
  swayAmount: number; // px ayunan kiri-kanan
  shape: number;      // 0-2 variasi shape
  colorIdx: number;
}

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

// Simbol yang jatuh — hati saja
const PetalShapes = [
  // Hati (love)
  (color: string) => (
    <path
      d="M6 15 C6 15 1 10.5 1 6.5 C1 3.9 3.1 2 6 4.8 C8.9 2 11 3.9 11 6.5 C11 10.5 6 15 6 15Z"
      fill={color}
    />
  ),
];

interface FloatingPetalsProps {
  count?: number;
  /** "fixed" untuk seluruh layar, "absolute" untuk ikut container */
  mode?: "fixed" | "absolute";
  /** Ukuran minimum kelopak dalam px */
  sizeMin?: number;
  /** Ukuran maksimum kelopak dalam px */
  sizeMax?: number;
  /** Opacity minimum kelopak */
  opacityMin?: number;
  /** Opacity maksimum kelopak */
  opacityMax?: number;
  /** Warna-warna kelopak (rgba string) */
  colors?: string[];
  className?: string;
}

// Palet default — menggunakan CSS variables tema agar warna mengikuti tema yang dipilih
// Catatan: FloatingPetals dirender client-side setelah ThemeProvider inject vars
const DEFAULT_COLORS = [
  "rgba(var(--rgb-primary-light),0.45)",
  "rgba(var(--rgb-primary-light),0.40)",
  "rgba(var(--rgb-primary),0.35)",
  "rgba(255,255,255,0.30)",
  "rgba(var(--rgb-primary-light),0.38)",
];

// Palet cover — lebih terang & opaque untuk efek ramai
const COVER_COLORS = [
  "rgba(var(--rgb-primary-light),0.70)",
  "rgba(var(--rgb-primary-light),0.65)",
  "rgba(var(--rgb-primary),0.60)",
  "rgba(255,255,255,0.55)",
  "rgba(var(--rgb-primary-light),0.68)",
  "rgba(var(--rgb-primary-light),0.60)",
];

export default function FloatingPetals({
  count = 18,
  mode = "fixed",
  sizeMin = 10,
  sizeMax = 20,
  opacityMin = 0.5,
  opacityMax = 1,
  colors,
  className = "",
}: FloatingPetalsProps) {
  const [petals, setPetals] = useState<Petal[]>([]);

  const palette = colors ?? DEFAULT_COLORS;

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: count }, (_, i) => {
      const rotate = randomBetween(0, 360);
      return {
        id: i,
        left:        randomBetween(0, 100),
        delay:       randomBetween(0, 14),
        duration:    randomBetween(10, 22),
        size:        randomBetween(sizeMin, sizeMax),
        opacity:     randomBetween(opacityMin, opacityMax),
        rotate,
        rotateEnd:   rotate + 180 + randomBetween(0, 180),
        swayAmount:  randomBetween(30, 90),
        shape:       0, // hanya satu shape (hati)
        colorIdx:    Math.floor(randomBetween(0, palette.length)),
      };
    });
    setPetals(generated);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, sizeMin, sizeMax, opacityMin, opacityMax]);

  if (petals.length === 0) return null;

  return (
    <div
        className={`inset-0 overflow-hidden pointer-events-none select-none z-10 ${mode === "fixed" ? "fixed" : "absolute"} ${className}`}
        aria-hidden="true"
      >
        {petals.map((p) => {
          const color   = palette[p.colorIdx % palette.length];
          const ShapeFn = PetalShapes[p.shape % PetalShapes.length];

          return (
            <div
              key={p.id}
              style={{
                position: "absolute",
                left:     `${p.left}%`,
                top:      0,
                width:    p.size,
                height:   p.size,
                ["--rot-start" as any]:     `${p.rotate}deg`,
                ["--rot-end" as any]:       `${p.rotateEnd}deg`,
                ["--petal-opacity" as any]: p.opacity,
                ["--sway" as any]:          `${p.swayAmount}px`,
                animation: [
                  `petalFall ${p.duration}s ${p.delay}s ease-in infinite`,
                  `petalSway ${p.duration * 0.6}s ${p.delay}s ease-in-out infinite`,
                ].join(", "),
              }}
            >
              <svg
                width={p.size}
                height={p.size}
                viewBox="0 0 12 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {ShapeFn(color)}
              </svg>
            </div>
          );
        })}
      </div>
  );
}

// Re-export preset warna cover supaya bisa dipakai di CoverSection
export { COVER_COLORS };
