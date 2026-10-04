// app/page.tsx
// Server component wrapper — export generateMetadata untuk OG tags dinamis per tamu
// Komponen UI-nya (client) ada di app/wedding-client.tsx

import type { Metadata } from "next";
import { getAllSettings } from "@/lib/db";
import WeddingPageClient from "./wedding-client";

// ──────────────────────────────────────────────
// Dynamic OG Metadata — berdasarkan ?to=NamaTamu
// ──────────────────────────────────────────────
export async function generateMetadata(
  { searchParams }: { searchParams: Promise<Record<string, string>> }
): Promise<Metadata> {
  const params   = await searchParams;
  const guestName = params.to ?? "";

  let s: Record<string, string> = {};
  try {
    s = await getAllSettings();
  } catch {
    // fallback ke default
  }

  const brideNick   = s.bride_nickname ?? "Mona";
  const groomNick   = s.groom_nickname ?? "Bana";
  const weddingDate = s.wedding_date   ?? "11 Desember 2026";

  // Pilih OG image: foto appreciation > foto bride > tidak ada fallback static
  // (og-image.jpg tidak ada di public, jadi jangan paksa URL yang broken)
  const ogImageUrl =
    s.appreciation_photo_url ||
    s.bride_photo_url        ||
    null;

  const title = guestName
    ? `Undangan untuk ${guestName} | ${brideNick} & ${groomNick}`
    : `Undangan Pernikahan ${brideNick} & ${groomNick}`;

  const description = guestName
    ? `Kepada Yth. ${guestName}, kami mengundang Anda untuk hadir di pernikahan ${brideNick} & ${groomNick}, ${weddingDate}.`
    : `Dengan penuh syukur, kami mengundang Anda untuk hadir di pernikahan ${brideNick} & ${groomNick}, ${weddingDate}.`;

  return {
    title,
    description,
    openGraph: {
      type:        "website",
      locale:      "id_ID",
      title,
      description,
      siteName:    `Undangan Pernikahan ${brideNick} & ${groomNick}`,
      images: ogImageUrl
        ? [{ url: ogImageUrl, width: 1200, height: 630, alt: title }]
        : [],
    },
    twitter: {
      card:        "summary_large_image",
      title,
      description,
      images:      ogImageUrl ? [ogImageUrl] : [],
    },
  };
}

// ──────────────────────────────────────────────
// Page
// ──────────────────────────────────────────────
export default function WeddingPage() {
  return <WeddingPageClient />;
}
