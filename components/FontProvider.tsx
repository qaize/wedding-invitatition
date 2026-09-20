"use client";

// components/FontProvider.tsx
// Inject CSS variable --font-script ke <body> berdasarkan font_family dari settings.
// Semua class font-script di Tailwind akan menggunakan font yang dipilih admin.

import { useEffect } from "react";

// Map key → CSS font-family string
const FONT_MAP: Record<string, string> = {
  "dancing-script":    "'Dancing Script', cursive",
  "great-vibes":       "'Great Vibes', cursive",
  "alex-brush":        "'Alex Brush', cursive",
  "parisienne":        "'Parisienne', cursive",
  "pinyon-script":     "'Pinyon Script', cursive",
  "cormorant-garamond":"'Cormorant Garamond', Georgia, serif",
  "playfair-display":  "'Playfair Display', Georgia, serif",
  "lora":              "'Lora', Georgia, serif",
};

export default function FontProvider() {
  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const key: string = data.settings?.font_family ?? "dancing-script";
        const fontFamily  = FONT_MAP[key] ?? FONT_MAP["dancing-script"];
        // Inject ke :root sehingga semua class yang pakai var(--font-script) ikut berubah
        document.documentElement.style.setProperty("--font-script", fontFamily);
      })
      .catch(() => {});
  }, []);

  return null; // tidak render apapun
}
