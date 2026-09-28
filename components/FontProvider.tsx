"use client";

// components/FontProvider.tsx
// Inject CSS variable --font-script ke <html> berdasarkan font_family dari settings.
// Semua class font-script di Tailwind akan menggunakan font yang dipilih admin.
// initialFontKey di-pass dari Server Component (layout.tsx) agar tidak ada flash font.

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

interface FontProviderProps {
  /** Font key dari server — jika ada, langsung apply tanpa fetch ulang */
  initialFontKey?: string;
}

export default function FontProvider({ initialFontKey }: FontProviderProps) {
  useEffect(() => {
    // Jika sudah ada initial dari server, apply langsung tanpa fetch
    if (initialFontKey) {
      const fontFamily = FONT_MAP[initialFontKey] ?? FONT_MAP["dancing-script"];
      document.documentElement.style.setProperty("--font-script", fontFamily);
      return;
    }

    // Fallback: fetch jika tidak ada initial (backward compat)
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const key: string = data.settings?.font_family ?? "dancing-script";
        const fontFamily  = FONT_MAP[key] ?? FONT_MAP["dancing-script"];
        document.documentElement.style.setProperty("--font-script", fontFamily);
      })
      .catch(() => {});
  }, [initialFontKey]);

  return null;
}
