"use client";

// components/AudioPlayer.tsx
// Floating music player — menggunakan elemen <audio> native (lebih reliable)
// Tema: Soft Blue Elegance

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface AudioPlayerHandle {
  /** Dipanggil saat user gesture (klik buka undangan) — langsung play */
  playOnOpen: () => void;
}

interface AudioPlayerProps {
  src?: string;
}

const AudioPlayer = forwardRef<AudioPlayerHandle, AudioPlayerProps>(
  function AudioPlayer({ src = "/audio/background-music.mp3" }, ref) {
    const audioRef  = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showLabel, setShowLabel] = useState(false);

    // Dipanggil dari parent tepat saat klik "Buka Undangan" (user gesture aktif)
    useImperativeHandle(ref, () => ({
      playOnOpen() {
        const audio = audioRef.current;
        if (!audio) return;
        audio.play()
          .then(() => setIsPlaying(true))
          .catch(() => {}); // browser block — silent
      },
    }));

    // Auto-pause saat tab tidak aktif, resume saat aktif kembali
    useEffect(() => {
      const handleVisibility = () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (document.hidden) {
          if (!audio.paused) {
            audio.pause();
            setIsPlaying(false);
            // tandai bahwa pause ini karena visibility, bukan user
            audio.dataset.pausedByVisibility = "1";
          }
        } else {
          if (audio.paused && audio.dataset.pausedByVisibility === "1") {
            audio.play()
              .then(() => setIsPlaying(true))
              .catch(() => {});
            delete audio.dataset.pausedByVisibility;
          }
        }
      };

      document.addEventListener("visibilitychange", handleVisibility);
      return () => document.removeEventListener("visibilitychange", handleVisibility);
    }, []);

    const toggle = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play()
          .then(() => setIsPlaying(true))
          .catch(console.error);
      }

      setShowLabel(true);
      setTimeout(() => setShowLabel(false), 2000);
    };

    return (
      <>
        {/* Elemen audio native — tersembunyi, dikendalikan via ref */}
        <audio
          ref={audioRef}
          src={src}
          loop
          preload="auto"
          onError={(e) => console.warn("Audio error:", e)}
          style={{ display: "none" }}
        />

        <div className="fixed bottom-20 right-5 z-40 flex items-center gap-3">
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
                  background:   "rgba(var(--rgb-dark-mid),0.9)",
                  color:        "#B8D9F0",
                  border:       "1px solid rgba(var(--rgb-primary),0.4)",
                  borderRadius: "12px",
                  whiteSpace:   "nowrap",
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
              background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
              boxShadow: isPlaying
                ? "0 0 0 0 rgba(var(--rgb-primary),0.5), 0 6px 24px rgba(var(--rgb-primary),0.4)"
                : "0 6px 24px rgba(var(--rgb-primary),0.3)",
            }}
          >
            {/* Ripple saat playing */}
            {isPlaying && (
              <>
                <motion.span
                  className="absolute inset-0 rounded-full"
                  animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                  style={{ background: "rgba(var(--rgb-primary),0.4)" }}
                />
                <motion.span
                  className="absolute inset-0 rounded-full"
                  animate={{ scale: [1, 1.9], opacity: [0.3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: 0.4, ease: "easeOut" }}
                  style={{ background: "rgba(var(--rgb-primary),0.3)" }}
                />
              </>
            )}
            <span className="relative text-xl select-none" style={{ color: "white", fontWeight: "bold" }}>
              {isPlaying ? "♫" : "♪"}
            </span>
          </motion.button>
        </div>
      </>
    );
  }
);

export default AudioPlayer;
