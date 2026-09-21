"use client";

// components/ThemeProvider.tsx
// Inject CSS custom properties tema warna ke <html> berdasarkan color_theme dari settings.
// Semua komponen yang menggunakan var(--color-primary) dll akan ikut berubah warnanya.
// Juga update <meta name="theme-color"> agar status bar mobile mengikuti tema.

import { useEffect } from "react";
import { getThemeByKey, buildThemeCSSVars } from "@/lib/theme-options";

// Terapkan CSS variables ke root element
function applyVars(root: HTMLElement, cssVars: string) {
  cssVars
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean)
    .forEach((declaration) => {
      const colonIdx = declaration.indexOf(":");
      if (colonIdx === -1) return;
      const prop  = declaration.slice(0, colonIdx).trim();
      const value = declaration.slice(colonIdx + 1).trim();
      root.style.setProperty(prop, value);
    });
}

// Update meta theme-color untuk status bar mobile
function updateThemeColor(color: string) {
  const selectors = [
    'meta[name="theme-color"]',
    'meta[name="theme-color"][media="(prefers-color-scheme: light)"]',
    'meta[name="theme-color"][media="(prefers-color-scheme: dark)"]',
  ];
  selectors.forEach((sel) => {
    const meta = document.querySelector<HTMLMetaElement>(sel);
    if (meta) meta.content = color;
  });
}

export default function ThemeProvider() {
  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const key: string = data.settings?.color_theme ?? "blue";
        const theme       = getThemeByKey(key);
        const cssVars     = buildThemeCSSVars(theme.colors);
        applyVars(document.documentElement, cssVars);
        updateThemeColor(theme.colors.dark);
      })
      .catch(() => {
        // Fallback: terapkan tema blue (default)
        const theme   = getThemeByKey("blue");
        const cssVars = buildThemeCSSVars(theme.colors);
        applyVars(document.documentElement, cssVars);
        updateThemeColor(theme.colors.dark);
      });
  }, []);

  return null;
}
