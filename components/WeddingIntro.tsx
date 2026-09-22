"use client";

// components/WeddingIntro.tsx
// Layar transisi elegan saat "Buka Undangan" diklik
// Menampilkan suku masing-masing mempelai dengan animasi masuk-keluar
// Bunga blooming 3D mekar di background bersamaan dengan konten

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WeddingIntroProps {
  brideName:  string;
  groomName:  string;
  brideTribe: string;
  groomTribe: string;
  hashtag?:   string;
  onDone:     () => void;
}

// ─── Ornamen garis dekoratif ─────────────────────────────────────────────────
function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 w-full my-3">
      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        className="h-px flex-1 max-w-[60px]"
        style={{ background: "linear-gradient(to right, transparent, rgba(184,217,240,0.7))" }}
      />
      <motion.span
        initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        className="text-xs" style={{ color: "rgba(var(--rgb-primary-light),0.70)" }}
      >✦</motion.span>
      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        className="h-px flex-1 max-w-[60px]"
        style={{ background: "linear-gradient(to left, transparent, rgba(184,217,240,0.7))" }}
      />
    </div>
  );
}

// ─── Satu kelopak SVG ────────────────────────────────────────────────────────
function PetalPath({ length, width, color, glowColor }: {
  length: number; width: number; color: string; glowColor: string;
}) {
  const cp = length * 0.55;
  const hw = width / 2;
  const d  = `M 0 0 C ${hw} ${cp * 0.4}, ${hw} ${cp * 0.8}, 0 ${length} C ${-hw} ${cp * 0.8}, ${-hw} ${cp * 0.4}, 0 0 Z`;
  const uid = `pg-${length}-${width}`;
  return (
    <svg width={width * 2} height={length + 4}
      viewBox={`${-width} -2 ${width * 2} ${length + 4}`}
      style={{ overflow: "visible", filter: `drop-shadow(0 0 ${width * 0.4}px ${glowColor})` }}>
      <defs>
        <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.95" />
          <stop offset="60%"  stopColor={color} stopOpacity="0.70" />
          <stop offset="100%" stopColor={color} stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${uid})`} />
      <line x1="0" y1="4" x2="0" y2={length * 0.75} stroke="white" strokeWidth="0.8" strokeOpacity="0.2" />
    </svg>
  );
}

// ─── Satu bunga lengkap ──────────────────────────────────────────────────────
function BloomFlower({
  petalCount, petalLength, petalWidth,
  petalColor, glowColor, innerColor, centerColor,
  bloomDelay, petalStagger, rotationOffset = 0,
}: {
  petalCount: number; petalLength: number; petalWidth: number;
  petalColor: string; glowColor: string; innerColor: string; centerColor: string;
  bloomDelay: number; petalStagger: number; rotationOffset?: number;
}) {
  const centerR    = petalWidth * 1.0;
  const centerGlow = petalWidth * 3.2;
  return (
    <div className="relative" style={{ width: 0, height: 0 }}>
      {/* Kelopak luar */}
      {Array.from({ length: petalCount }).map((_, i) => {
        const angle = (360 / petalCount) * i + rotationOffset;
        return (
          <motion.div key={i}
            style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0% 0%", rotate: angle }}
            initial={{ scaleY: 0, scaleX: 0, opacity: 0 }}
            animate={{ scaleY: 1, scaleX: 1, opacity: 1 }}
            transition={{ delay: bloomDelay + i * petalStagger, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div style={{ transform: "translateX(-50%)" }}>
              <PetalPath length={petalLength} width={petalWidth} color={petalColor} glowColor={glowColor} />
            </div>
          </motion.div>
        );
      })}
      {/* Kelopak dalam */}
      {Array.from({ length: petalCount }).map((_, i) => {
        const angle = (360 / petalCount) * i + rotationOffset + (180 / petalCount);
        return (
          <motion.div key={`in-${i}`}
            style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0% 0%", rotate: angle }}
            initial={{ scaleY: 0, scaleX: 0, opacity: 0 }}
            animate={{ scaleY: 1, scaleX: 1, opacity: 0.80 }}
            transition={{ delay: bloomDelay + petalCount * petalStagger + i * (petalStagger * 0.6), duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div style={{ transform: "translateX(-50%)" }}>
              <PetalPath length={petalLength * 0.58} width={petalWidth * 0.70} color={innerColor} glowColor={glowColor} />
            </div>
          </motion.div>
        );
      })}
      {/* Glow putik */}
      <motion.div style={{ position: "absolute", left: -centerGlow, top: -centerGlow, width: centerGlow * 2, height: centerGlow * 2, borderRadius: "50%", background: `radial-gradient(circle, ${centerColor} 0%, transparent 70%)`, pointerEvents: "none" }}
        initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 0.6, scale: 1 }}
        transition={{ delay: bloomDelay + petalCount * petalStagger * 0.4, duration: 0.4 }} />
      {/* Putik inti */}
      <motion.div style={{ position: "absolute", left: -centerR, top: -centerR, width: centerR * 2, height: centerR * 2, borderRadius: "50%", background: centerColor, boxShadow: `0 0 ${centerR * 2}px ${centerColor}` }}
        initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: bloomDelay + petalCount * petalStagger * 0.2, duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }} />
    </div>
  );
}

// ─── Background bloom layer ──────────────────────────────────────────────────
function BloomBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden>
      {/* Glow radial melebar */}
      <motion.div className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(var(--rgb-primary),0.18) 0%, transparent 60%)" }}
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0, 0.9, 0.5], scale: [0.4, 1.3, 1.6] }}
        transition={{ delay: 0.1, duration: 1.4, ease: "easeOut" }}
      />

      {/* Ripple rings */}
      {[0, 0.12, 0.24].map((d, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ border: "1px solid rgba(var(--rgb-primary-light),0.20)", width: 100, height: 100, left: "50%", top: "50%", marginLeft: -50, marginTop: -50 }}
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 10, opacity: 0 }}
          transition={{ delay: 0.3 + d, duration: 1.2, ease: "easeOut" }}
        />
      ))}

      {/* Bunga utama tengah — 3 layer */}
      <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}>
        <motion.div className="relative"
          initial={{ scale: 0.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.34, 1.2, 0.64, 1] }}
        >
          {/* Layer luar 8 kelopak */}
          <div className="absolute" style={{ transform: "translate(-50%, -50%) scale(1)" }}>
            <BloomFlower petalCount={8} petalLength={140} petalWidth={32}
              petalColor="rgba(var(--rgb-primary-light),0.60)" glowColor="rgba(var(--rgb-primary),0.45)"
              innerColor="rgba(var(--rgb-primary-light),0.85)" centerColor="rgba(var(--rgb-primary-light),0.9)"
              bloomDelay={0.15} petalStagger={0.045} rotationOffset={0} />
          </div>
          {/* Layer tengah 6 kelopak */}
          <div className="absolute" style={{ transform: "translate(-50%, -50%) scale(0.62)" }}>
            <BloomFlower petalCount={6} petalLength={130} petalWidth={30}
              petalColor="rgba(var(--rgb-primary),0.80)" glowColor="rgba(var(--rgb-primary),0.55)"
              innerColor="rgba(255,255,255,0.75)" centerColor="white"
              bloomDelay={0.30} petalStagger={0.050} rotationOffset={22.5} />
          </div>
          {/* Layer dalam 5 kelopak */}
          <div className="absolute" style={{ transform: "translate(-50%, -50%) scale(0.32)" }}>
            <BloomFlower petalCount={5} petalLength={120} petalWidth={28}
              petalColor="rgba(255,255,255,0.85)" glowColor="rgba(var(--rgb-primary-light),0.7)"
              innerColor="rgba(var(--rgb-primary-light),0.95)" centerColor="white"
              bloomDelay={0.45} petalStagger={0.055} rotationOffset={10} />
          </div>
          {/* Putik cahaya */}
          <motion.div className="absolute rounded-full"
            style={{ width: 48, height: 48, left: -24, top: -24, background: "radial-gradient(circle, white 0%, rgba(var(--rgb-primary-light),0.85) 40%, transparent 70%)", boxShadow: "0 0 36px 10px rgba(var(--rgb-primary-light),0.45), 0 0 70px 20px rgba(var(--rgb-primary),0.20)" }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.3, 1.0], opacity: [0, 1, 0.85] }}
            transition={{ delay: 0.55, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }} />
        </motion.div>
      </div>

      {/* Partikel serbuk sari */}
      {Array.from({ length: 14 }).map((_, i) => {
        const angle = (360 / 14) * i;
        const dist  = 70 + (i % 3) * 35;
        const rad   = (angle * Math.PI) / 180;
        return (
          <motion.div key={i} className="absolute rounded-full"
            style={{ width: i % 2 === 0 ? 5 : 3, height: i % 2 === 0 ? 5 : 3, background: i % 3 === 0 ? "rgba(var(--rgb-primary-light),0.90)" : "rgba(255,255,255,0.65)", left: "50%", top: "50%", marginLeft: -(i % 2 === 0 ? 2.5 : 1.5), marginTop: -(i % 2 === 0 ? 2.5 : 1.5), boxShadow: "0 0 5px rgba(var(--rgb-primary-light),0.7)" }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={{ x: Math.cos(rad) * dist, y: Math.sin(rad) * dist, opacity: [0, 0.9, 0], scale: [0, 1.1, 0] }}
            transition={{ delay: 0.5 + (i % 4) * 0.04, duration: 0.85, ease: "easeOut" }}
          />
        );
      })}

      {/* Bunga kecil di 4 sudut — mekar lebih lambat */}
      {[
        { x: "12%", y: "15%", scale: 0.30, delay: 0.35 },
        { x: "88%", y: "15%", scale: 0.25, delay: 0.50 },
        { x: "10%", y: "82%", scale: 0.22, delay: 0.45 },
        { x: "88%", y: "80%", scale: 0.28, delay: 0.40 },
      ].map((pos, i) => (
        <motion.div key={`corner-${i}`}
          className="absolute"
          style={{ left: pos.x, top: pos.y, transform: "translate(-50%, -50%)" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: pos.scale, opacity: 0.55 }}
          transition={{ delay: pos.delay, duration: 0.7, ease: [0.34, 1.3, 0.64, 1] }}
        >
          <BloomFlower petalCount={6} petalLength={130} petalWidth={30}
            petalColor="rgba(var(--rgb-primary-light),0.70)" glowColor="rgba(var(--rgb-primary),0.40)"
            innerColor="rgba(255,255,255,0.70)" centerColor="rgba(var(--rgb-primary-light),0.9)"
            bloomDelay={0} petalStagger={0.04} rotationOffset={i * 15} />
        </motion.div>
      ))}
    </div>
  );
}

// ─── Komponen utama ──────────────────────────────────────────────────────────
export default function WeddingIntro({
  brideName, groomName, brideTribe, groomTribe, hashtag, onDone,
}: WeddingIntroProps) {
  const [visible, setVisible] = useState(true);

  // Auto-dismiss setelah 3.2 detik
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 3200);
    return () => clearTimeout(t);
  }, []);

  const handleExitComplete = () => onDone();

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          key="wedding-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
          style={{ background: "var(--gradient-dark)" }}
        >
          {/* ── Bloom background — mekar bersamaan dengan konten ── */}
          <BloomBackground />

          {/* ── Overlay gelap tipis agar teks tetap terbaca ── */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "rgba(var(--rgb-dark),0.45)" }} />

          {/* ── Konten teks — di atas bloom ── */}
          <div className="relative z-10 flex flex-col items-center px-10 text-center select-none"
            style={{ maxWidth: 420 }}>

            {/* Label atas */}
            <motion.p
              initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-sans text-xs tracking-[0.35em] uppercase mb-6"
              style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}
            >
              Bersatunya Dua Budaya
            </motion.p>

            {/* Mempelai wanita */}
            <motion.div
              initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <span className="font-script leading-none"
                style={{ color: "color-mix(in srgb, var(--color-primary-light) 70%, white)", fontSize: "clamp(2.2rem, 10vw, 3.8rem)" }}>
                {brideName}
              </span>
              <motion.span
                initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="font-sans text-xs tracking-[0.3em] uppercase mt-1"
                style={{ color: "rgba(var(--rgb-primary-light),0.70)" }}
              >
                Suku {brideTribe}
              </motion.span>
            </motion.div>

            <Divider />

            {/* Simbol & */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.6, ease: "backOut" }}
              className="my-2"
            >
              <span className="font-script"
                style={{ color: "rgba(var(--rgb-primary),0.80)", fontSize: "clamp(1.8rem, 7vw, 2.8rem)" }}>
                &amp;
              </span>
            </motion.div>

            <Divider />

            {/* Mempelai pria */}
            <motion.div
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <span className="font-script leading-none"
                style={{ color: "color-mix(in srgb, var(--color-primary-light) 70%, white)", fontSize: "clamp(2.2rem, 10vw, 3.8rem)" }}>
                {groomName}
              </span>
              <motion.span
                initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="font-sans text-xs tracking-[0.3em] uppercase mt-1"
                style={{ color: "rgba(var(--rgb-primary-light),0.70)" }}
              >
                Suku {groomTribe}
              </motion.span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.7 }}
              className="font-serif text-xs italic mt-8 tracking-wide"
              style={{ color: "rgba(var(--rgb-primary-light),0.35)" }}
            >
              Dua hati, dua budaya, satu ikatan
            </motion.p>

            {/* Hashtag */}
            {hashtag && (
              <motion.p
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.6, ease: "easeOut" }}
                className="font-sans text-sm tracking-[0.25em] mt-3"
                style={{ color: "rgba(var(--rgb-primary-light),0.60)" }}
              >
                {hashtag}
              </motion.p>
            )}

            {/* Progress bar */}
            <motion.div
              className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 h-0.5 rounded-full"
              style={{ background: "rgba(var(--rgb-primary),0.5)", width: 80 }}
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 2.8, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

