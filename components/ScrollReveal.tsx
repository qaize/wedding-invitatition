"use client";

// components/ScrollReveal.tsx
// Reusable scroll-triggered reveal wrapper menggunakan Framer Motion.
// Mendukung berbagai arah animasi, delay, dan stagger children.

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "scale" | "fade";

interface ScrollRevealProps {
  children:   ReactNode;
  direction?: Direction;
  delay?:     number;        // detik
  duration?:  number;        // detik
  distance?:  number;        // px
  once?:      boolean;       // animasi hanya sekali (default true)
  amount?:    number;        // berapa proporsi elemen harus terlihat (0-1)
  className?: string;
  stagger?:   boolean;       // aktifkan staggerChildren
  staggerDelay?: number;     // delay antar child (detik)
}

function buildVariants(
  direction: Direction,
  distance: number,
  duration: number,
  delay: number,
): Variants {
  const ease = [0.25, 0.46, 0.45, 0.94] as const;

  const offsets: Record<Direction, { x?: number; y?: number; scale?: number; filter?: string }> = {
    up:    { y: distance },
    down:  { y: -distance },
    left:  { x: distance },
    right: { x: -distance },
    scale: { scale: 0.88 },
    fade:  {},
  };

  const off = offsets[direction];

  return {
    hidden: {
      opacity: 0,
      ...off,
      filter: "blur(4px)",
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration,
        delay,
        ease,
      },
    },
  };
}

/**
 * ScrollReveal — bungkus elemen dengan animasi saat masuk viewport.
 *
 * @example
 * <ScrollReveal direction="up" delay={0.1}>
 *   <h2>Judul</h2>
 * </ScrollReveal>
 *
 * // Dengan stagger children
 * <ScrollReveal stagger staggerDelay={0.08}>
 *   <Card />
 *   <Card />
 *   <Card />
 * </ScrollReveal>
 */
export default function ScrollReveal({
  children,
  direction   = "up",
  delay       = 0,
  duration    = 0.65,
  distance    = 30,
  once        = true,
  amount      = 0.25,
  className,
  stagger     = false,
  staggerDelay = 0.1,
}: ScrollRevealProps) {
  const variants = stagger
    ? {
        hidden:  { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren:   delay,
          },
        },
      }
    : buildVariants(direction, distance, duration, delay);

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * ScrollRevealItem — child item untuk dipakai di dalam ScrollReveal stagger.
 *
 * @example
 * <ScrollReveal stagger>
 *   <ScrollRevealItem direction="up"><Card /></ScrollRevealItem>
 *   <ScrollRevealItem direction="up"><Card /></ScrollRevealItem>
 * </ScrollReveal>
 */
export function ScrollRevealItem({
  children,
  direction  = "up",
  duration   = 0.5,
  distance   = 24,
  className,
}: Omit<ScrollRevealProps, "stagger" | "staggerDelay" | "once" | "amount" | "delay">) {
  const variants = buildVariants(direction, distance, duration, 0);
  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}
