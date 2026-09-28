// app/layout.tsx
// Root layout — metadata SEO, viewport, dan shell HTML
// Tema warna di-inject server-side agar tidak ada flash of default color

import type { Metadata, Viewport } from "next";
import "./globals.css";
import FontProvider from "@/components/FontProvider";
import ThemeProvider from "@/components/ThemeProvider";
import { getAllSettings } from "@/lib/db";
import { getThemeByKey, buildThemeCSSVars } from "@/lib/theme-options";

// ──────────────────────────────────────────────
// SEO Metadata
// ──────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL ?? "https://localhost:3000",
  ),
  title: "Undangan Pernikahan Mona & Bana | 11 Desember 2026",
  description:
    "Dengan penuh syukur dan bahagia, kami mengundang Anda untuk hadir dan memberikan doa restu pada pernikahan Mona & Bana, Jum'at 11 Desember 2026 di Pangkalan Kerinci, Riau.",
  keywords: [
    "undangan pernikahan",
    "wedding invitation",
    "Mona Bana",
    "pernikahan Pangkalan Kerinci",
    "Riau",
    "digital invitation",
  ],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Undangan Pernikahan Mona & Bana",
    description: "Jum'at, 11 Desember 2026 — Pangkalan Kerinci, Riau",
    siteName: "Undangan Pernikahan Mona & Bana",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Undangan Pernikahan Mona & Bana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Undangan Pernikahan Mona & Bana",
    description: "Jum'at, 11 Desember 2026 — Pangkalan Kerinci, Riau",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0F2340" },
    { media: "(prefers-color-scheme: dark)", color: "#0F2340" },
  ],
};

// ──────────────────────────────────────────────
// Root Layout
// ──────────────────────────────────────────────
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Fetch tema di server agar CSS vars tersedia sebelum browser render frame pertama
  let themeStyle = "";
  let fontFamily = "dancing-script";
  try {
    const settings = await getAllSettings();
    const themeKey = settings.color_theme ?? "blue";
    fontFamily = settings.font_family ?? "dancing-script";
    const theme = getThemeByKey(themeKey);
    themeStyle = `:root { ${buildThemeCSSVars(theme.colors)} }`;
  } catch {
    // Fallback blue — sama dengan default globals.css, tidak ada efek
  }

  return (
    <html lang="id" className="scroll-smooth">
      <head>
        {/* Preconnect ke Google Fonts untuk performa */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        {/* Inject tema warna server-side — zero flash of default color */}
        {themeStyle && (
          <style
            id="theme-vars"
            dangerouslySetInnerHTML={{ __html: themeStyle }}
          />
        )}
      </head>
      <body
        className="min-h-screen"
        style={{ background: "var(--color-dark)" }}
      >
        <FontProvider initialFontKey={fontFamily} />
        <ThemeProvider />
        {children}
      </body>
    </html>
  );
}
