/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ─── Tema dinamis via CSS variables ──────────────────────────
        // Mengikuti warna tema yang dipilih di admin settings.
        // Gunakan: text-theme-primary, bg-theme-dark, border-theme-soft, dsb.
        theme: {
          primary:      "var(--color-primary)",
          "primary-lt": "var(--color-primary-light)",
          "primary-dk": "var(--color-primary-dark)",
          dark:         "var(--color-dark)",
          "dark-mid":   "var(--color-dark-mid)",
          "dark-lt":    "var(--color-dark-light)",
          soft:         "var(--color-soft)",
          "soft-mid":   "var(--color-soft-mid)",
          "soft-lt":    "var(--color-soft-light)",
        },

        // ─── Static colors (backward compat / admin UI) ───────────────
        blue: {
          50:  "#F0F7FF",
          100: "#E8F4FD",
          200: "#D0E8F8",
          300: "#B8D9F0",
          400: "#7DB8E8",
          500: "#4A90D9",
          600: "#2C72C0",
          700: "#1A5498",
          800: "#1A3A5C",
          900: "#0F2340",
          DEFAULT: "#4A90D9",
          light: "#7DB8E8",
          dark: "#2C72C0",
        },
        navy: {
          DEFAULT: "#1A3A5C",
          light: "#2C5282",
          dark: "#0F2340",
        },
        silver: {
          DEFAULT: "#8094A8",
          light: "#C0C8D0",
          dark: "#607080",
        },
        // Tetap ada untuk backward compat komponen lama
        burgundy: {
          800: "#1A3A5C",
          900: "#0F2340",
          DEFAULT: "#1A3A5C",
        },
        gold: {
          400: "#7DB8E8",
          500: "#4A90D9",
          600: "#2C72C0",
          DEFAULT: "#4A90D9",
          light: "#B8D9F0",
          dark: "#2C72C0",
        },
        ivory: {
          DEFAULT: "#F8FBFF",
          warm:    "#F0F7FF",
          light:   "#FAFCFF",
        },
        cream: {
          DEFAULT: "#F0F7FF",
          dark:    "#E8F4FD",
        },
      },
      fontFamily: {
        serif:   ["'Cinzel'", "Georgia", "serif"],
        script:  ["'Dancing Script'", "cursive"],
        sans:    ["'Nunito'", "system-ui", "sans-serif"],
        heading: ["'Cinzel'", "Georgia", "serif"],
        // Semua opsi font undangan — dapat dipakai via className="font-*"
        "dancing-script":    ["'Dancing Script'", "cursive"],
        "great-vibes":       ["'Great Vibes'", "cursive"],
        "alex-brush":        ["'Alex Brush'", "cursive"],
        "parisienne":        ["'Parisienne'", "cursive"],
        "pinyon-script":     ["'Pinyon Script'", "cursive"],
        "cormorant-garamond":["'Cormorant Garamond'", "Georgia", "serif"],
        "playfair-display":  ["'Playfair Display'", "Georgia", "serif"],
        "lora":              ["'Lora'", "Georgia", "serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        "fade-in":   "fadeIn 1s ease-in-out forwards",
        "slide-up":  "slideUp 0.8s ease-out forwards",
        "float":     "float 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "pulse-theme": "pulseTheme 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-8px)" },
        },
        pulseTheme: {
          "0%, 100%": { boxShadow: "0 0 0 0 var(--color-glow)" },
          "50%":      { boxShadow: "0 0 0 10px transparent" },
        },
      },
      backgroundImage: {
        "theme-gradient":    "var(--gradient-primary)",
        "theme-dark":        "var(--gradient-dark)",
        "theme-soft":        "var(--gradient-soft)",
        // Static fallbacks
        "blue-gradient":  "linear-gradient(135deg, #4A90D9 0%, #7DB8E8 50%, #4A90D9 100%)",
        "navy-gradient":  "linear-gradient(180deg, #0F2340 0%, #1A3A5C 50%, #2C5282 100%)",
        "soft-gradient":  "linear-gradient(180deg, #F0F7FF 0%, #E8F4FD 100%)",
      },
      boxShadow: {
        "theme":     "0 4px 24px var(--color-glow)",
        "theme-lg":  "0 8px 40px var(--color-glow-strong)",
        "card":     "0 2px 20px rgba(26,58,92,0.08)",
        "elegant":  "0 4px 32px rgba(26,58,92,0.12)",
        "soft":     "0 2px 16px var(--color-glow-soft)",
        // Static fallbacks
        "blue":     "0 4px 24px rgba(74,144,217,0.25)",
        "blue-lg":  "0 8px 40px rgba(74,144,217,0.35)",
      },
    },
  },
  plugins: [],
};
