// lib/section-variants.ts
// Shared color tokens untuk light/dark section variant alternating

export type SectionVariant = "light" | "dark";

export const SECTION_BG = {
  light: "linear-gradient(180deg, #F0F7FF 0%, #E8F4FD 100%)",
  dark:  "linear-gradient(180deg, #0F2340 0%, #1A3A5C 60%, #2C5282 100%)",
} as const;

export const SECTION_COLORS = {
  light: {
    label:      "#4A90D9",
    title:      "#1A3A5C",
    titleScript: "#1A3A5C",
    divider:    "rgba(74,144,217,0.4)",
    dividerIcon: "#4A90D9",
    subtitle:   "#6B7A8D",         // slate-ish
    text:       "#4A6A8A",
    cardBg:     "white",
    cardBorder: "rgba(74,144,217,0.15)",
    cardShadow: "0 4px 24px rgba(26,58,92,0.08)",
    ornament:   "rgba(74,144,217,0.5)",
  },
  dark: {
    label:      "#7DB8E8",
    title:      "#93C5FD",
    titleScript: "#ffffff",
    divider:    "rgba(74,144,217,0.5)",
    dividerIcon: "#7DB8E8",
    subtitle:   "#B8D9F0",
    text:       "#B8D9F0",
    cardBg:     "rgba(255,255,255,0.08)",
    cardBorder: "rgba(74,144,217,0.3)",
    cardShadow: "0 4px 32px rgba(0,0,0,0.2)",
    ornament:   "rgba(74,144,217,0.4)",
  },
} as const;
