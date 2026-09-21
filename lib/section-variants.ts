// lib/section-variants.ts
// Shared color tokens untuk light/dark section variant alternating.
// Semua warna menggunakan CSS custom properties sehingga mengikuti tema yang dipilih admin.

export type SectionVariant = "light" | "dark";

export const SECTION_BG = {
  light: "var(--gradient-soft)",
  dark:  "var(--gradient-dark)",
} as const;

export const SECTION_COLORS = {
  light: {
    label:       "var(--color-primary)",
    title:       "var(--color-dark-mid)",
    titleScript: "var(--color-dark-mid)",
    divider:     "rgba(var(--rgb-primary),0.4)",
    dividerIcon: "var(--color-primary)",
    subtitle:    "#6B7A8D",
    text:        "var(--color-dark-light)",
    cardBg:      "white",
    cardBorder:  "rgba(var(--rgb-primary),0.15)",
    cardShadow:  "0 4px 24px rgba(var(--rgb-dark-mid),0.08)",
    ornament:    "rgba(var(--rgb-primary),0.5)",
  },
  dark: {
    label:       "var(--color-primary-light)",
    title:       "var(--color-primary-light)",
    titleScript: "#ffffff",
    divider:     "rgba(var(--rgb-primary),0.5)",
    dividerIcon: "var(--color-primary-light)",
    subtitle:    "var(--color-soft-mid)",
    text:        "var(--color-soft-mid)",
    cardBg:      "rgba(255,255,255,0.08)",
    cardBorder:  "rgba(var(--rgb-primary),0.3)",
    cardShadow:  "0 4px 32px rgba(0,0,0,0.2)",
    ornament:    "rgba(var(--rgb-primary),0.4)",
  },
} as const;
