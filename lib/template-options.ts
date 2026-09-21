// lib/template-options.ts
// Definisi pilihan Template Ornamen, Animasi Kelopak, dan Ornamen Section
// Digunakan di admin panel dan komponen undangan

// ─────────────────────────────────────────────────────────────────
// ORNAMENT STYLE — gaya ornamen keseluruhan di cover & intro
// ─────────────────────────────────────────────────────────────────
export interface OrnamentStyleOption {
  key:     string;
  label:   string;
  desc:    string;
  preview: string; // emoji / icon untuk preview cepat
  // Config yang diterapkan ke komponen
  showFlowerOrnament:  boolean; // FlowerOrnament di sudut cover
  showBloomingFlowers: boolean; // BloomingFlowers berputar di cover
  bloomingCount:       number;  // jumlah bunga (0 = off)
}

export const ORNAMENT_STYLE_OPTIONS: OrnamentStyleOption[] = [
  {
    key:   "minimal",
    label: "Minimal",
    desc:  "Bersih, tanpa ornamen bunga. Elegan modern.",
    preview: "◇",
    showFlowerOrnament:  false,
    showBloomingFlowers: false,
    bloomingCount:       0,
  },
  {
    key:   "classic",
    label: "Klasik",
    desc:  "Ornamen bunga di sudut, tanpa animasi berputar.",
    preview: "✿",
    showFlowerOrnament:  true,
    showBloomingFlowers: false,
    bloomingCount:       0,
  },
  {
    key:   "blooming",
    label: "Blooming",
    desc:  "Bunga mekar berputar di latar cover — romantis & hidup.",
    preview: "🌸",
    showFlowerOrnament:  true,
    showBloomingFlowers: true,
    bloomingCount:       12,
  },
  {
    key:   "grand",
    label: "Grand",
    desc:  "Ornamen lengkap — bunga melimpah, mewah & penuh.",
    preview: "🌺",
    showFlowerOrnament:  true,
    showBloomingFlowers: true,
    bloomingCount:       20,
  },
];

// ─────────────────────────────────────────────────────────────────
// PETAL INTENSITY — kepadatan kelopak jatuh di seluruh halaman
// ─────────────────────────────────────────────────────────────────
export interface PetalIntensityOption {
  key:         string;
  label:       string;
  desc:        string;
  preview:     string;
  count:       number;  // jumlah kelopak (FloatingPetals count prop)
  sizeMin:     number;
  sizeMax:     number;
}

export const PETAL_INTENSITY_OPTIONS: PetalIntensityOption[] = [
  {
    key:     "none",
    label:   "Tanpa Kelopak",
    desc:    "Tidak ada animasi kelopak jatuh.",
    preview: "✕",
    count:   0,
    sizeMin: 0,
    sizeMax: 0,
  },
  {
    key:     "light",
    label:   "Ringan",
    desc:    "Sedikit kelopak, halus & tidak mengganggu.",
    preview: "❄",
    count:   8,
    sizeMin: 8,
    sizeMax: 14,
  },
  {
    key:     "medium",
    label:   "Sedang",
    desc:    "Kelopak cukup terasa, seimbang & elegan.",
    preview: "✿",
    count:   16,
    sizeMin: 10,
    sizeMax: 20,
  },
  {
    key:     "heavy",
    label:   "Lebat",
    desc:    "Hujan kelopak penuh — dramatis & meriah.",
    preview: "🌸",
    count:   28,
    sizeMin: 10,
    sizeMax: 22,
  },
];

// ─────────────────────────────────────────────────────────────────
// SECTION ORNAMENT — ornamen tambahan di tiap section konten
// ─────────────────────────────────────────────────────────────────
export interface SectionOrnamentOption {
  key:     string;
  label:   string;
  desc:    string;
  preview: string;
  showCornerFlowers:  boolean; // FlowerOrnament di sudut section
  showDividerFlowers: boolean; // ornamen kecil di divider antar section
  showDotPattern:     boolean; // dot-pattern background opacity
}

export const SECTION_ORNAMENT_OPTIONS: SectionOrnamentOption[] = [
  {
    key:     "none",
    label:   "Tanpa Ornamen",
    desc:    "Section bersih tanpa dekorasi tambahan.",
    preview: "□",
    showCornerFlowers:  false,
    showDividerFlowers: false,
    showDotPattern:     false,
  },
  {
    key:     "corner",
    label:   "Sudut Elegan",
    desc:    "Ornamen bunga kecil di sudut tiap section.",
    preview: "❧",
    showCornerFlowers:  true,
    showDividerFlowers: false,
    showDotPattern:     false,
  },
  {
    key:     "full",
    label:   "Penuh",
    desc:    "Sudut + divider + pola titik latar — mewah & klasik.",
    preview: "✦",
    showCornerFlowers:  true,
    showDividerFlowers: true,
    showDotPattern:     true,
  },
];

// ─────────────────────────────────────────────────────────────────
// Helper: ambil config berdasarkan key
// ─────────────────────────────────────────────────────────────────
export function getOrnamentStyle(key: string): OrnamentStyleOption {
  return ORNAMENT_STYLE_OPTIONS.find((o) => o.key === key) ?? ORNAMENT_STYLE_OPTIONS[1];
}

export function getPetalIntensity(key: string): PetalIntensityOption {
  return PETAL_INTENSITY_OPTIONS.find((o) => o.key === key) ?? PETAL_INTENSITY_OPTIONS[2];
}

export function getSectionOrnament(key: string): SectionOrnamentOption {
  return SECTION_ORNAMENT_OPTIONS.find((o) => o.key === key) ?? SECTION_ORNAMENT_OPTIONS[1];
}
