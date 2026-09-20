// lib/font-options.ts
// Pilihan font undangan — file terpisah tanpa dependency ke DB
// Aman diimpor dari Client Components

export const FONT_OPTIONS = [
  { key: "dancing-script",    label: "Dancing Script",    preview: "Mona & Bana", desc: "Elegan, klasik, paling populer untuk undangan" },
  { key: "great-vibes",       label: "Great Vibes",       preview: "Mona & Bana", desc: "Mewah, mengalir, cocok untuk wedding formal" },
  { key: "alex-brush",        label: "Alex Brush",        preview: "Mona & Bana", desc: "Halus dan romantis, mudah dibaca" },
  { key: "parisienne",        label: "Parisienne",        preview: "Mona & Bana", desc: "Feminin, artistik, berkesan mewah" },
  { key: "pinyon-script",     label: "Pinyon Script",     preview: "Mona & Bana", desc: "Klasik kaligrafi, sangat elegan" },
  { key: "cormorant-garamond",label: "Cormorant Garamond",preview: "Mona & Bana", desc: "Serif elegan, cocok untuk heading formal" },
  { key: "playfair-display",  label: "Playfair Display",  preview: "Mona & Bana", desc: "Modern serif, tegas namun elegan" },
  { key: "lora",              label: "Lora",              preview: "Mona & Bana", desc: "Serif seimbang, nyaman dibaca di web" },
] as const;

export type FontKey = typeof FONT_OPTIONS[number]["key"];
