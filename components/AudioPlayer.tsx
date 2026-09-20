"use client";

// components/AudioPlayer.tsx
// Floating music player — sticky di pojok kanan bawah layar
// Tema: Soft Blue Elegance

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AudioPlayerProps {
  /** Path ke file audio di /public, atau URL eksternal */
  src?: string;
  /** Apakah musik langsung play saat komponen mount */
  autoPlay?: boolean;
}

export default function AudioPlayer({
  src = "/audio/background-music.mp3",
  autoPlay = false,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  // Inisialisasi audio element (hanya saat src berubah)
  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  // Trigger autoPlay secara terpisah — jalan saat prop autoPlay berubah jadi true
  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Browser memblokir autoplay sebelum interaksi pengguna — normal
          setIsPlaying(false);
        });
    }
  }, [autoPlay]);

  const toggle = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(console.error);
    }

    // Tampilkan label sementara
    setShowLabel(true);
    setTimeout(() => setShowLabel(false), 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Label status */}
      <AnimatePresence>
        {showLabel && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
            className="font-sans text-xs tracking-wide px-3 py-1.5"
            style={{
              background: "rgba(26,58,92,0.9)",
              color: "#B8D9F0",
              border: "1px solid rgba(74,144,217,0.4)",
              borderRadius: "12px",
              whiteSpace: "nowrap",
            }}
          >
            {isPlaying ? "♪ Musik diputar" : "♪ Musik dijeda"}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tombol play/pause */}
      <motion.button
        onClick={toggle}
        animate={{ rotate: isPlaying ? [0, 360] : 0 }}
        transition={
          isPlaying
            ? { repeat: Infinity, duration: 8, ease: "linear" }
            : { duration: 0.3 }
        }
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
        className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg focus:outline-none"
        style={{
          background: "linear-gradient(135deg, #4A90D9, #2C72C0)",
          boxShadow: isPlaying
            ? "0 0 0 0 rgba(74,144,217,0.5), 0 6px 24px rgba(74,144,217,0.4)"
            : "0 6px 24px rgba(74,144,217,0.3)",
        }}
      >
        {/* Ripple effect saat playing */}
        {isPlaying && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full"
              animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
              style={{ background: "rgba(74,144,217,0.4)" }}
            />
            <motion.span
              className="absolute inset-0 rounded-full"
              animate={{ scale: [1, 1.9], opacity: [0.3, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                delay: 0.4,
                ease: "easeOut",
              }}
              style={{ background: "rgba(74,144,217,0.3)" }}
            />
          </>
        )}

        {/* Ikon musik */}
        <span
          className="relative text-xl select-none"
          style={{ color: "white", fontWeight: "bold" }}
        >
          {isPlaying ? "♫" : "♪"}
        </span>
      </motion.button>
    </div>
  );
}

// Hook untuk digunakan dari luar (mis. trigger play dari tombol Cover)
export function useAudioPlayer(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(src);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [src]);

  const play = () => {
    audioRef.current?.play().catch(console.error);
  };

  return { play };
}
