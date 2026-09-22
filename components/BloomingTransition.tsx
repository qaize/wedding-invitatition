"use client";

// components/BloomingTransition.tsx
// Efek transisi fullscreen — bunga mekar 3D dari tengah layar
// Dipicu saat "Buka Undangan" diklik, sebelum WeddingIntro tampil.
//
// Urutan animasi:
//   1. Layar gelap fade-in (0.0s)
//   2. Kuncup muncul di tengah, tumbuh (0.1s)
//   3. Kelopak membuka satu per satu keluar dari kuncup (0.5s)
//   4. Bunga mekar penuh + glow (0.9s)
//   5. Bunga "meledak" / expand ke seluruh layar (1.4s)
//   6. Layar fade-out → onDone() dipanggil (2.0s)

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BloomingTransitionProps {
  onDone: () => void;
}

// ─── Petal SVG path — satu kelopak berbentuk tetes air ─────────────────────
function PetalPath({
  length,
  width,
  color,
  glowColor,
}: {
  length: number;
  width: number;
  color: string;
  glowColor: string;
}) {
  // Kelopak: kurva bezier dari origin ke ujung, simetris
  const cp = length * 0.55;
  const hw = width / 2;
  const d  = `M 0 0 C ${hw} ${cp * 0.4}, ${hw} ${cp * 0.8}, 0 ${length} C ${-hw} ${cp * 0.8}, ${-hw} ${cp * 0.4}, 0 0 Z`;

  return (
    <svg
      width={width * 2}
      height={length + 4}
      viewBox={`${-width} -2 ${width * 2} ${length + 4}`}
      style={{ overflow: "visible", filter: `drop-shadow(0 0 ${width * 0.5}px ${glowColor})` }}
    >
      {/* Gradient fill kelopak — lebih terang di tengah */}
      <defs>
        <linearGradient id={`petal-grad-${length}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color}  stopOpacity="0.95" />
          <stop offset="60%"  stopColor={color}  stopOpacity="0.75" />
          <stop offset="100%" stopColor={color}  stopOpacity="0.30" />
        </linearGradient>
        {/* Highlight putih di sisi kiri kelopak */}
        <linearGradient id={`petal-shine-${length}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="white" stopOpacity="0.35" />
          <stop offset="40%"  stopColor="white" stopOpacity="0.10" />
          <stop offset="100%" stopColor="white" stopOpacity="0"    />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#petal-grad-${length})`} />
      {/* Vein / urat kelopak tipis */}
      <line
        x1="0" y1="4" x2="0" y2={length * 0.80}
        stroke="white" strokeWidth="0.8" strokeOpacity="0.25"
      />
      {/* Shine layer */}
      <path d={d} fill={`url(#petal-shine-${length})`} opacity="0.6" />
    </svg>
  );
}

// ─── Satu bunga lengkap ─────────────────────────────────────────────────────
function Bloom({
  petalCount,
  petalLength,
  petalWidth,
  petalColor,
  glowColor,
  innerColor,
  centerColor,
  bloomDelay,
  petalStagger,
  rotationOffset = 0,
}: {
  petalCount:    number;
  petalLength:   number;
  petalWidth:    number;
  petalColor:    string;
  glowColor:     string;
  innerColor:    string;
  centerColor:   string;
  bloomDelay:    number;
  petalStagger:  number;
  rotationOffset?: number;
}) {
  const centerR    = petalWidth * 1.1;
  const centerGlow = petalWidth * 3.5;

  return (
    <div className="relative" style={{ width: 0, height: 0 }}>
      {/* Kelopak — masing-masing rotate sesuai posisinya */}
      {Array.from({ length: petalCount }).map((_, i) => {
        const angle = (360 / petalCount) * i + rotationOffset;
        return (
          <motion.div
            key={i}
            style={{
              position:        "absolute",
              left:            0,
              top:             0,
              transformOrigin: "0% 0%",
              rotate:          angle,
            }}
            initial={{ scaleY: 0, scaleX: 0, opacity: 0 }}
            animate={{ scaleY: 1, scaleX: 1, opacity: 1 }}
            transition={{
              delay:    bloomDelay + i * petalStagger,
              duration: 0.55,
              ease:     [0.34, 1.56, 0.64, 1], // spring-like overshoot
            }}
          >
            {/* Translate ke atas agar origin di pangkal kelopak */}
            <div style={{ transform: "translateX(-50%)" }}>
              <PetalPath
                length={petalLength}
                width={petalWidth}
                color={petalColor}
                glowColor={glowColor}
              />
            </div>
          </motion.div>
        );
      })}

      {/* Layer kelopak dalam (lebih kecil, warna lebih cerah) */}
      {Array.from({ length: petalCount }).map((_, i) => {
        const angle = (360 / petalCount) * i + rotationOffset + (180 / petalCount);
        return (
          <motion.div
            key={`inner-${i}`}
            style={{
              position:        "absolute",
              left:            0,
              top:             0,
              transformOrigin: "0% 0%",
              rotate:          angle,
            }}
            initial={{ scaleY: 0, scaleX: 0, opacity: 0 }}
            animate={{ scaleY: 1, scaleX: 1, opacity: 0.85 }}
            transition={{
              delay:    bloomDelay + petalCount * petalStagger + i * (petalStagger * 0.7),
              duration: 0.45,
              ease:     [0.34, 1.56, 0.64, 1],
            }}
          >
            <div style={{ transform: "translateX(-50%)" }}>
              <PetalPath
                length={petalLength * 0.62}
                width={petalWidth * 0.75}
                color={innerColor}
                glowColor={glowColor}
              />
            </div>
          </motion.div>
        );
      })}

      {/* Putik tengah — glow besar */}
      <motion.div
        style={{
          position:    "absolute",
          left:        -centerGlow,
          top:         -centerGlow,
          width:       centerGlow * 2,
          height:      centerGlow * 2,
          borderRadius: "50%",
          background:  `radial-gradient(circle, ${centerColor} 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ delay: bloomDelay + petalCount * petalStagger * 0.5, duration: 0.5 }}
      />

      {/* Putik inti kecil */}
      <motion.div
        style={{
          position:     "absolute",
          left:         -centerR,
          top:          -centerR,
          width:        centerR * 2,
          height:       centerR * 2,
          borderRadius: "50%",
          background:   centerColor,
          boxShadow:    `0 0 ${centerR * 2}px ${centerColor}`,
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay:    bloomDelay + petalCount * petalStagger * 0.3,
          duration: 0.4,
          ease:     [0.34, 1.56, 0.64, 1],
        }}
      />
    </div>
  );
}

// ─── Komponen utama ─────────────────────────────────────────────────────────
export default function BloomingTransition({ onDone }: BloomingTransitionProps) {
  const doneCalledRef = useRef(false);

  useEffect(() => {
    // Total durasi: bloom (~1.4s) + tahan sebentar + exit fade
    const t = setTimeout(() => {
      if (!doneCalledRef.current) {
        doneCalledRef.current = true;
        onDone();
      }
    }, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <AnimatePresence>
      <motion.div
        key="blooming-transition"
        className="fixed inset-0 z-[55] flex items-center justify-center overflow-hidden"
        style={{ background: "var(--gradient-dark)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      >
        {/* ── Glow radial latar belakang — berdetak mengikuti mekar ── */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(var(--rgb-primary),0.22) 0%, transparent 65%)",
          }}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: [0, 1, 0.7], scale: [0.3, 1.2, 1.8] }}
          transition={{ delay: 0.4, duration: 1.6, ease: "easeOut" }}
        />

        {/* ── Lingkaran ripple yang mengembang ── */}
        {[0, 0.15, 0.30].map((d, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              border: "1px solid rgba(var(--rgb-primary-light),0.25)",
              width:  120,
              height: 120,
              left:   "50%",
              top:    "50%",
              marginLeft: -60,
              marginTop:  -60,
            }}
            initial={{ scale: 0, opacity: 0.7 }}
            animate={{ scale: 8, opacity: 0 }}
            transition={{ delay: 0.5 + d, duration: 1.4, ease: "easeOut" }}
          />
        ))}

        {/* ── Bunga utama — mekar dari tengah ── */}
        <motion.div
          className="relative flex items-center justify-center"
          initial={{ scale: 0.1, opacity: 0 }}
          animate={{ scale: [0.1, 1.15, 1.0], opacity: 1 }}
          transition={{ delay: 0.2, duration: 1.0, ease: [0.34, 1.3, 0.64, 1] }}
        >
          {/* Layer bunga luar — 8 kelopak besar */}
          <div className="absolute" style={{ transform: "scale(1)" }}>
            <Bloom
              petalCount={8}
              petalLength={160}
              petalWidth={38}
              petalColor="rgba(var(--rgb-primary-light),0.75)"
              glowColor="rgba(var(--rgb-primary),0.5)"
              innerColor="rgba(var(--rgb-primary-light),0.95)"
              centerColor="rgba(var(--rgb-primary-light),0.9)"
              bloomDelay={0.35}
              petalStagger={0.055}
              rotationOffset={0}
            />
          </div>

          {/* Layer bunga tengah — 6 kelopak medium */}
          <div className="absolute" style={{ transform: "scale(0.68)" }}>
            <Bloom
              petalCount={6}
              petalLength={145}
              petalWidth={34}
              petalColor="rgba(var(--rgb-primary),0.85)"
              glowColor="rgba(var(--rgb-primary),0.6)"
              innerColor="rgba(255,255,255,0.80)"
              centerColor="white"
              bloomDelay={0.55}
              petalStagger={0.060}
              rotationOffset={22.5}
            />
          </div>

          {/* Layer bunga dalam — 5 kelopak kecil */}
          <div className="absolute" style={{ transform: "scale(0.36)" }}>
            <Bloom
              petalCount={5}
              petalLength={130}
              petalWidth={30}
              petalColor="rgba(255,255,255,0.90)"
              glowColor="rgba(var(--rgb-primary-light),0.8)"
              innerColor="rgba(var(--rgb-primary-light),0.95)"
              centerColor="white"
              bloomDelay={0.75}
              petalStagger={0.065}
              rotationOffset={10}
            />
          </div>

          {/* Putik cahaya tengah — paling akhir mekar */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width:      56,
              height:     56,
              background: "radial-gradient(circle, white 0%, rgba(var(--rgb-primary-light),0.9) 40%, transparent 70%)",
              boxShadow:  "0 0 40px 12px rgba(var(--rgb-primary-light),0.55), 0 0 80px 24px rgba(var(--rgb-primary),0.25)",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.4, 1.0], opacity: [0, 1, 0.95] }}
            transition={{ delay: 0.9, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          />
        </motion.div>

        {/* ── Partikel serbuk sari menyebar ── */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (360 / 16) * i;
          const dist  = 80 + (i % 3) * 40;
          const rad   = (angle * Math.PI) / 180;
          return (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                width:      i % 2 === 0 ? 6 : 4,
                height:     i % 2 === 0 ? 6 : 4,
                background: i % 3 === 0
                  ? "rgba(var(--rgb-primary-light),0.90)"
                  : "rgba(255,255,255,0.70)",
                left: "50%",
                top:  "50%",
                marginLeft: -(i % 2 === 0 ? 3 : 2),
                marginTop:  -(i % 2 === 0 ? 3 : 2),
                boxShadow: "0 0 6px rgba(var(--rgb-primary-light),0.8)",
              }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={{
                x: Math.cos(rad) * dist,
                y: Math.sin(rad) * dist,
                opacity: [0, 1, 0],
                scale:   [0, 1.2, 0],
              }}
              transition={{
                delay:    0.85 + (i % 4) * 0.05,
                duration: 0.9,
                ease:     "easeOut",
              }}
            />
          );
        })}

        {/* ── Fade-out overlay — menutupi seluruh layar di akhir ── */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "var(--gradient-dark)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.65, duration: 0.55, ease: "easeIn" }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
