// app/layout.tsx
// Root layout — metadata SEO, viewport, dan shell HTML

import type { Metadata, Viewport } from "next";
import "./globals.css";

// ──────────────────────────────────────────────
// SEO Metadata
// ──────────────────────────────────────────────
export const metadata: Metadata = {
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
  width:         "device-width",
  initialScale:  1,
  maximumScale:  1, // Mencegah zoom pada mobile agar layout tidak rusak
  userScalable:  false,
  themeColor:    "#8B0000",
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="bg-cream min-h-screen">
        {children}
      </body>
    </html>
  );
}
