// lib/theme-options.ts
// Definisi variasi tema warna untuk undangan pernikahan
// Setiap tema mendefinisikan CSS custom properties yang akan di-inject ke :root

export interface ThemeColors {
  // Primary — warna aksen utama (tombol, border highlight, dsb)
  primary:        string; // mis. #4A90D9
  primaryLight:   string; // mis. #7DB8E8
  primaryDark:    string; // mis. #2C72C0

  // Dark — warna latar gelap (hero, footer, header admin)
  dark:           string; // mis. #0F2340
  darkMid:        string; // mis. #1A3A5C
  darkLight:      string; // mis. #2C5282

  // Soft — warna latar terang / bg card
  soft:           string; // mis. #F0F7FF
  softMid:        string; // mis. #E8F4FD
  softLight:      string; // mis. #FAFCFF

  // Text atas dark bg
  textOnDark:     string; // mis. rgba(255,255,255,0.85)
  textOnDarkMuted:string; // mis. rgba(255,255,255,0.45)

  // Scrollbar & aksen kecil
  scrollbar:      string; // mis. rgba(74,144,217,0.35)
  scrollbarHover: string; // mis. rgba(74,144,217,0.6)

  // Gradient strings (CSS)
  gradientPrimary:string; // mis. linear-gradient(135deg, #4A90D9 0%, #2C72C0 100%)
  gradientDark:   string; // mis. linear-gradient(180deg, #0F2340 0%, #1A3A5C 100%)
  gradientSoft:   string; // mis. linear-gradient(180deg, #F0F7FF 0%, #E8F4FD 100%)

  // Glow / shadow warna
  glow:           string; // mis. rgba(74,144,217,0.35)
  glowStrong:     string; // mis. rgba(74,144,217,0.5)
  glowSoft:       string; // mis. rgba(74,144,217,0.12)
}

export interface ThemeOption {
  key:     string;
  label:   string;
  desc:    string;
  swatch:  string[];   // 2-3 warna untuk preview swatch
  colors:  ThemeColors;
}

// ──────────────────────────────────────────────────────
// 1. BLUE ELEGANCE (Default — tema biru biru lembut)
// ──────────────────────────────────────────────────────
const themeBlue: ThemeOption = {
  key:    "blue",
  label:  "Blue Elegance",
  desc:   "Biru lembut elegan — tema bawaan",
  swatch: ["#4A90D9", "#1A3A5C", "#F0F7FF"],
  colors: {
    primary:         "#4A90D9",
    primaryLight:    "#7DB8E8",
    primaryDark:     "#2C72C0",
    dark:            "#0F2340",
    darkMid:         "#1A3A5C",
    darkLight:       "#2C5282",
    soft:            "#F0F7FF",
    softMid:         "#E8F4FD",
    softLight:       "#FAFCFF",
    textOnDark:      "rgba(255,255,255,0.88)",
    textOnDarkMuted: "rgba(255,255,255,0.45)",
    scrollbar:       "rgba(74,144,217,0.35)",
    scrollbarHover:  "rgba(74,144,217,0.60)",
    gradientPrimary: "linear-gradient(135deg, #4A90D9 0%, #2C72C0 100%)",
    gradientDark:    "linear-gradient(180deg, #0F2340 0%, #1A3A5C 50%, #2C5282 100%)",
    gradientSoft:    "linear-gradient(180deg, #F0F7FF 0%, #E8F4FD 100%)",
    glow:            "rgba(74,144,217,0.35)",
    glowStrong:      "rgba(74,144,217,0.55)",
    glowSoft:        "rgba(74,144,217,0.12)",
  },
};

// ──────────────────────────────────────────────────────
// 2. BURGUNDY GOLD (Merah anggur + emas lembut)
// ──────────────────────────────────────────────────────
const themeBurgundy: ThemeOption = {
  key:    "burgundy",
  label:  "Burgundy Gold",
  desc:   "Merah anggur mewah dengan sentuhan emas",
  swatch: ["#8B2252", "#4A1228", "#FFF5F0"],
  colors: {
    primary:         "#8B2252",
    primaryLight:    "#B5537A",
    primaryDark:     "#5C1036",
    dark:            "#2A0614",
    darkMid:         "#4A1228",
    darkLight:       "#6B2440",
    soft:            "#FFF5F0",
    softMid:         "#FFE8E0",
    softLight:       "#FFFAFA",
    textOnDark:      "rgba(255,240,235,0.90)",
    textOnDarkMuted: "rgba(255,220,210,0.45)",
    scrollbar:       "rgba(139,34,82,0.35)",
    scrollbarHover:  "rgba(139,34,82,0.60)",
    gradientPrimary: "linear-gradient(135deg, #8B2252 0%, #5C1036 100%)",
    gradientDark:    "linear-gradient(180deg, #2A0614 0%, #4A1228 50%, #6B2440 100%)",
    gradientSoft:    "linear-gradient(180deg, #FFF5F0 0%, #FFE8E0 100%)",
    glow:            "rgba(139,34,82,0.35)",
    glowStrong:      "rgba(139,34,82,0.55)",
    glowSoft:        "rgba(139,34,82,0.12)",
  },
};

// ──────────────────────────────────────────────────────
// 3. MAROON ROSE (Deep maroon #620000 + cream elegan)
// ──────────────────────────────────────────────────────
const themeMaroon: ThemeOption = {
  key:    "maroon",
  label:  "Maroon Rose",
  desc:   "Marun dalam #620000 dengan krem elegan",
  swatch: ["#E8C9A0", "#620000", "#FFF8F0"],
  colors: {
    // Primary = cream/gold — dipakai untuk teks & aksen di atas background gelap
    // agar kontras maksimal di cover, footer, dan section dark
    primary:         "#C8956C",   // terracotta/krem hangat — tombol, border
    primaryLight:    "#E8C9A0",   // krem terang — teks utama di atas dark bg
    primaryDark:     "#A0704A",   // krem tua — hover state

    // Dark = maroon dalam — latar belakang utama
    dark:            "#620000",   // maroon murni (sesuai request)
    darkMid:         "#7A0A0A",   // maroon medium
    darkLight:       "#961414",   // maroon terang

    // Soft = cream putih — section light bg
    soft:            "#FFF8F0",   // krem sangat lembut
    softMid:         "#FCEEDE",   // krem pastel
    softLight:       "#FFFDF9",   // putih krem

    textOnDark:      "rgba(255,240,220,0.92)",   // krem hangat — teks utama di dark
    textOnDarkMuted: "rgba(232,200,160,0.50)",   // krem redup — teks sekunder

    scrollbar:       "rgba(200,149,108,0.35)",
    scrollbarHover:  "rgba(200,149,108,0.65)",

    gradientPrimary: "linear-gradient(135deg, #C8956C 0%, #A0704A 100%)",
    gradientDark:    "linear-gradient(180deg, #620000 0%, #7A0A0A 50%, #961414 100%)",
    gradientSoft:    "linear-gradient(180deg, #FFF8F0 0%, #FCEEDE 100%)",

    glow:            "rgba(200,149,108,0.35)",
    glowStrong:      "rgba(200,149,108,0.60)",
    glowSoft:        "rgba(200,149,108,0.12)",
  },
};

// ──────────────────────────────────────────────────────
// 4. MIDNIGHT BLACK (Hitam mewah + aksen silver-gold)
// ──────────────────────────────────────────────────────
const themeBlack: ThemeOption = {
  key:    "black",
  label:  "Midnight Black",
  desc:   "Hitam mewah elegan dengan aksen silver",
  swatch: ["#C8A96E", "#1A1A1A", "#F5F5F0"],
  colors: {
    primary:         "#C8A96E",
    primaryLight:    "#DEC48E",
    primaryDark:     "#A88848",
    dark:            "#0A0A0A",
    darkMid:         "#1A1A1A",
    darkLight:       "#2E2E2E",
    soft:            "#F5F5F0",
    softMid:         "#EEEEEA",
    softLight:       "#FAFAFA",
    textOnDark:      "rgba(245,235,215,0.90)",
    textOnDarkMuted: "rgba(220,210,195,0.45)",
    scrollbar:       "rgba(200,169,110,0.35)",
    scrollbarHover:  "rgba(200,169,110,0.60)",
    gradientPrimary: "linear-gradient(135deg, #C8A96E 0%, #A88848 100%)",
    gradientDark:    "linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 50%, #2E2E2E 100%)",
    gradientSoft:    "linear-gradient(180deg, #F5F5F0 0%, #EEEEEA 100%)",
    glow:            "rgba(200,169,110,0.35)",
    glowStrong:      "rgba(200,169,110,0.55)",
    glowSoft:        "rgba(200,169,110,0.12)",
  },
};

// ──────────────────────────────────────────────────────
// 5. SAGE GREY (Abu-abu anggun + sage hijau lembut)
// ──────────────────────────────────────────────────────
const themeGrey: ThemeOption = {
  key:    "grey",
  label:  "Sage Grey",
  desc:   "Abu-abu anggun dengan sentuhan sage elegan",
  swatch: ["#7A8E82", "#2E3D38", "#F2F4F2"],
  colors: {
    primary:         "#7A8E82",
    primaryLight:    "#9BADA4",
    primaryDark:     "#556760",
    dark:            "#1A2420",
    darkMid:         "#2E3D38",
    darkLight:       "#445550",
    soft:            "#F2F4F2",
    softMid:         "#E6EAE7",
    softLight:       "#F8FAF8",
    textOnDark:      "rgba(235,242,238,0.90)",
    textOnDarkMuted: "rgba(210,225,218,0.45)",
    scrollbar:       "rgba(122,142,130,0.35)",
    scrollbarHover:  "rgba(122,142,130,0.60)",
    gradientPrimary: "linear-gradient(135deg, #7A8E82 0%, #556760 100%)",
    gradientDark:    "linear-gradient(180deg, #1A2420 0%, #2E3D38 50%, #445550 100%)",
    gradientSoft:    "linear-gradient(180deg, #F2F4F2 0%, #E6EAE7 100%)",
    glow:            "rgba(122,142,130,0.35)",
    glowStrong:      "rgba(122,142,130,0.55)",
    glowSoft:        "rgba(122,142,130,0.12)",
  },
};

// ──────────────────────────────────────────────────────
// Kumpulan semua tema
// ──────────────────────────────────────────────────────
export const THEME_OPTIONS: ThemeOption[] = [
  themeBlue,
  themeBurgundy,
  themeMaroon,
  themeBlack,
  themeGrey,
];

export type ThemeKey = "blue" | "burgundy" | "maroon" | "black" | "grey";

export function getThemeByKey(key: string): ThemeOption {
  return THEME_OPTIONS.find((t) => t.key === key) ?? themeBlue;
}

/**
 * Menghasilkan string CSS custom properties untuk diterapkan ke :root
 * Dipanggil oleh ThemeProvider (client) atau generateStaticThemeCSS (server).
 */
export function buildThemeCSSVars(colors: ThemeColors): string {
  // Helper: hex to r,g,b string
  const hexToRgb = (hex: string): string => {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `${r},${g},${b}`;
  };

  const primaryRGB      = hexToRgb(colors.primary);
  const darkRGB         = hexToRgb(colors.dark);
  const darkMidRGB      = hexToRgb(colors.darkMid);
  const primaryLightRGB = hexToRgb(colors.primaryLight);

  // Soft RGB untuk section bg transparan
  const softRGB    = hexToRgb(colors.soft);
  const softMidRGB = hexToRgb(colors.softMid);
  const darkLightRGB = hexToRgb(colors.darkLight);

  return `
    --color-primary:            ${colors.primary};
    --color-primary-light:      ${colors.primaryLight};
    --color-primary-dark:       ${colors.primaryDark};
    --color-dark:               ${colors.dark};
    --color-dark-mid:           ${colors.darkMid};
    --color-dark-light:         ${colors.darkLight};
    --color-soft:               ${colors.soft};
    --color-soft-mid:           ${colors.softMid};
    --color-soft-light:         ${colors.softLight};
    --color-text-on-dark:       ${colors.textOnDark};
    --color-text-on-dark-muted: ${colors.textOnDarkMuted};
    --color-scrollbar:          ${colors.scrollbar};
    --color-scrollbar-hover:    ${colors.scrollbarHover};
    --gradient-primary:         ${colors.gradientPrimary};
    --gradient-dark:            ${colors.gradientDark};
    --gradient-soft:            ${colors.gradientSoft};
    --color-glow:               ${colors.glow};
    --color-glow-strong:        ${colors.glowStrong};
    --color-glow-soft:          ${colors.glowSoft};
    --rgb-primary:              ${primaryRGB};
    --rgb-dark:                 ${darkRGB};
    --rgb-dark-mid:             ${darkMidRGB};
    --rgb-primary-light:        ${primaryLightRGB};
    --section-bg-light:         linear-gradient(180deg, rgba(${softRGB},0.88) 0%, rgba(${softMidRGB},0.88) 100%);
    --section-bg-dark:          linear-gradient(180deg, rgba(${darkRGB},0.90) 0%, rgba(${darkMidRGB},0.90) 50%, rgba(${darkLightRGB},0.90) 100%);
  `.trim();
}
