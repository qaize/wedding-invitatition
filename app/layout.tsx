// app/layout.tsx
// Root layout — metadata SEO, viewport, dan shell HTML

import type { Metadata, Viewport } from "next";
import "./globals.css";
import FontProvider from "@/components/FontProvider";
import ThemeProvider from "@/components/ThemeProvider";

// ──────────────────────────────────────────────
// SEO Metadata
// ──────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL ?? "https://localhost:3000"
  ),
  title: "Undangan Pernikahan Mona & Bana | 11 Desember 2026",
  description:
    "Dengan penuh syukur dan bahagia, kami mengundang Anda untuk hadir dan memberikan doa restu pada pernikahan Mona & Bana, Jum'at 11 Desember 2026 di Kota Padang, Sumatera Barat.",
  keywords: [
    "undangan pernikahan",
    "wedding invitation",
    "Mona Bana",
    "pernikahan Padang",
    "Minangkabau",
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
    type:        "website",
    locale:      "id_ID",
    title:       "Undangan Pernikahan Mona & Bana",
    description: "Jum'at, 11 Desember 2026 — Kota Padang, Sumatera Barat",
    siteName:    "Undangan Pernikahan Mona & Bana",
    images: [
      {
        url:    "/images/og-image.jpg",
        width:  1200,
        height: 630,
        alt:    "Undangan Pernikahan Mona & Bana",
      },
    ],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Undangan Pernikahan Mona & Bana",
    description: "Jum'at, 11 Desember 2026 — Kota Padang, Sumatera Barat",
    images:      ["/images/og-image.jpg"],
  },
  robots: {
    index:  false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width:        "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0F2340" },
    { media: "(prefers-color-scheme: dark)",  color: "#0F2340" },
  ],
};

// ──────────────────────────────────────────────
// Root Layout
// ──────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        {/* Preconnect ke Google Fonts untuk performa */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="min-h-screen" style={{ background: "var(--color-dark)" }}>
        <FontProvider />
        <ThemeProvider />
        {children}
      </body>
    </html>
  );
}
