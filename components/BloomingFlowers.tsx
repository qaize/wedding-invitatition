"use client";

// components/BloomingFlowers.tsx
// Bunga-bunga yang "mekar" di background cover — animasi bloom (scale + fade)
// Tema: Soft Blue Elegance

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Flower {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  petals: number;
  colorIdx: number;
  rotation: number;
  pulseDelay: number;
  spinDuration: number; // detik per satu putaran penuh
  spinDir: 1 | -1;     // arah putar: 1 = CW, -1 = CCW
}

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

const FLOWER_COLORS = [
  { petal: "rgba(var(--rgb-primary-light),0.28)", center: "rgba(var(--rgb-primary-light),0.55)", glow: "rgba(var(--rgb-primary),0.12)"  },
  { petal: "rgba(var(--rgb-primary-light),0.25)", center: "rgba(255,255,255,0.55)",  glow: "rgba(var(--rgb-primary-light),0.10)" },
  { petal: "rgba(var(--rgb-primary),0.22)",  center: "rgba(var(--rgb-primary-light),0.55)",  glow: "rgba(var(--rgb-primary),0.12)"  },
  { petal: "rgba(var(--rgb-primary-light),0.25)", center: "rgba(255,255,255,0.50)", glow: "rgba(var(--rgb-primary-light),0.11)" },
  { petal: "rgba(255,255,255,0.20)", center: "rgba(var(--rgb-primary-light),0.55)",  glow: "rgba(var(--rgb-primary-light),0.08)" },
];

// SVG bunga — kelopak digenerate secara programatik
function FlowerSVG({
  size,
  petals,
  color,
  rotation,
}: {
  size: number;
  petals: number;
  color: (typeof FLOWER_COLORS)[0];
  rotation: number;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const petalW = size * 0.22;
  const petalH = size * 0.40;
  const petalOffset = size * 0.18;
  const centerR = size * 0.14;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* Glow latar */}
      <circle
        cx={cx}
        cy={cy}
        r={size * 0.48}
        fill={color.glow}
        style={{ filter: `blur(${size * 0.18}px)` }}
      />

      {/* Kelopak */}
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i + rotation;
        const rad   = (angle * Math.PI) / 180;
        const px    = cx + Math.cos(rad) * petalOffset;
        const py    = cy + Math.sin(rad) * petalOffset;
        return (
          <ellipse
            key={i}
            cx={px}
            cy={py}
            rx={petalW}
            ry={petalH}
            fill={color.petal}
            transform={`rotate(${angle + 90}, ${px}, ${py})`}
          />
        );
      })}

      {/* Kelopak layer dalam (lebih kecil, sedikit berbeda warna) */}
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i + rotation + 360 / petals / 2;
        const rad   = (angle * Math.PI) / 180;
        const px    = cx + Math.cos(rad) * (petalOffset * 0.6);
        const py    = cy + Math.sin(rad) * (petalOffset * 0.6);
        return (
          <ellipse
            key={`inner-${i}`}
            cx={px}
            cy={py}
            rx={petalW * 0.7}
            ry={petalH * 0.65}
            fill={color.center}
            opacity={0.6}
            transform={`rotate(${angle + 90}, ${px}, ${py})`}
          />
        );
      })}

      {/* Putik tengah */}
      <circle cx={cx} cy={cy} r={centerR}       fill={color.center} opacity={0.95} />
      <circle cx={cx} cy={cy} r={centerR * 0.5} fill="white"        opacity={0.7}  />

      {/* Titik-titik serbuk sari */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (60 * i * Math.PI) / 180;
        return (
          <circle
            key={`pollen-${i}`}
            cx={cx + Math.cos(angle) * centerR * 1.4}
            cy={cy + Math.sin(angle) * centerR * 1.4}
            r={centerR * 0.18}
            fill={color.center}
            opacity={0.8}
          />
        );
      })}
    </svg>
  );
}

interface BloomingFlowersProps {
  count?: number;
  className?: string;
}

export default function BloomingFlowers({
  count = 10,
  className = "",
}: BloomingFlowersProps) {
  const [flowers, setFlowers] = useState<Flower[]>([]);

  useEffect(() => {
    const generated: Flower[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x:           randomBetween(3, 97),
      y:           randomBetween(3, 97),
      size:        i < 3 ? randomBetween(90, 120) : randomBetween(35, 55),
      delay:       randomBetween(0, 3),
      duration:    randomBetween(1.8, 3.2),
      petals:      Math.random() > 0.5 ? 6 : 5,
      colorIdx:    Math.floor(randomBetween(0, FLOWER_COLORS.length)),
      rotation:    randomBetween(0, 60),
      pulseDelay:  randomBetween(0, 4),
      spinDuration: randomBetween(8, 20),
      spinDir:     Math.random() > 0.5 ? 1 : -1,
    }));
    setFlowers(generated);
  }, [count]);

  if (flowers.length === 0) return null;

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none z-[5] ${className}`}
      aria-hidden="true"
    >
      {flowers.map((f) => {
        const color = FLOWER_COLORS[f.colorIdx];

        return (
          <motion.div
            key={f.id}
            style={{
              position: "absolute",
              left:     `${f.x}%`,
              top:      `${f.y}%`,
              width:    f.size,
              height:   f.size,
              marginLeft: -f.size / 2,
              marginTop:  -f.size / 2,
            }}
            // Mekar: muncul dari skala 0
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale:   [0, 1.15, 1],
              opacity: [0, 0.55, 0.45],
            }}
            transition={{
              delay:    f.delay,
              duration: f.duration,
              ease:     "easeOut",
              // setelah mekar, bunga "bernapas" (pulse pelan)
              times: [0, 0.75, 1],
            }}
          >
            {/* Spin + pulse setelah mekar */}
            <motion.div
              animate={{
                scale:   [1, 1.08, 1],
                opacity: [0.45, 0.55, 0.45],
                // Rotasi terus-menerus tanpa jump: pakai nilai besar agar smooth
                rotate:  f.spinDir === 1 ? [0, 360] : [0, -360],
              }}
              transition={{
                scale: {
                  delay:      f.delay + f.duration,
                  duration:   3 + f.pulseDelay,
                  repeat:     Infinity,
                  ease:       "easeInOut",
                },
                opacity: {
                  delay:      f.delay + f.duration,
                  duration:   3 + f.pulseDelay,
                  repeat:     Infinity,
                  ease:       "easeInOut",
                },
                rotate: {
                  delay:      f.delay + f.duration,
                  duration:   f.spinDuration,
                  repeat:     Infinity,
                  ease:       "linear",
                  repeatType: "loop",
                },
              }}
            >
              <FlowerSVG
                size={f.size}
                petals={f.petals}
                color={color}
                rotation={f.rotation}
              />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
