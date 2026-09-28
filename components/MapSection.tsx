"use client";

// components/MapSection.tsx
// Section khusus peta lokasi — tampilkan embedded Google Maps
// untuk akad & resepsi (atau 1 map jika same_venue = true)

import { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";
import {
  type SectionVariant,
  SECTION_BG,
  SECTION_COLORS,
} from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

// ──────────────────────────────────────────────
// Sub-component: satu tile peta
// ──────────────────────────────────────────────
function MapTile({
  label,
  venue,
  address,
  mapsUrl,
  embedUrl,
}: {
  label: string;
  venue: string;
  address: string;
  mapsUrl: string;
  embedUrl: string;
}) {
  const [iframeError, setIframeError] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // Bangun src iframe — prioritas embedUrl (resmi dari admin), fallback maps.google embed
  const iframeSrc = embedUrl || (() => {
    if (!mapsUrl) return null;
    try {
      const u = new URL(mapsUrl);
      const q = u.searchParams.get("q") ?? venue;
      return `https://www.google.com/maps/embed/v1/place?key=AIzaSyD-placeholder&q=${encodeURIComponent(q)}`;
    } catch { return null; }
  })();

  // Fallback src pakai maps.google.com biasa (lebih kompatibel dari embed/v1 tanpa API key)
  const fallbackSrc = (() => {
    if (!mapsUrl) return null;
    try {
      const u = new URL(mapsUrl);
      const q = u.searchParams.get("q") ?? venue;
      return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&output=embed&z=16&hl=id`;
    } catch { return null; }
  })();

  // Src yang benar-benar dipakai: jika embedUrl ada, pakai embedUrl langsung,
  // otherwise pakai fallbackSrc (maps.google.com output=embed)
  const activeSrc = embedUrl || fallbackSrc;

  return (
    <div
      className="flex flex-col rounded-3xl overflow-hidden w-full"
      style={{
        background: "white",
        border: "1px solid rgba(var(--rgb-primary),0.15)",
        boxShadow: "0 4px 24px rgba(var(--rgb-dark-mid),0.10)",
      }}
    >
      {/* Label atas */}
      <div
        className="px-5 py-3 flex items-center gap-2"
        style={{
          background: "rgba(var(--rgb-primary),0.06)",
          borderBottom: "1px solid rgba(var(--rgb-primary),0.12)",
        }}
      >
        <FaMapMarkerAlt
          className="text-sm flex-shrink-0"
          style={{ color: "var(--color-primary)" }}
        />
        <span
          className="font-sans text-xs font-semibold tracking-wide uppercase"
          style={{ color: "var(--color-primary)" }}
        >
          {label}
        </span>
      </div>

      {/* Map area */}
      {activeSrc && !iframeError ? (
        <div className="relative" style={{ height: "220px" }}>
          {/* Loading placeholder */}
          {!iframeLoaded && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 animate-pulse"
              style={{ background: "rgba(var(--rgb-primary),0.04)" }}
            >
              <FaMapMarkerAlt
                className="text-2xl"
                style={{ color: "rgba(var(--rgb-primary),0.3)" }}
              />
              <span
                className="font-sans text-xs"
                style={{ color: "rgba(var(--rgb-primary),0.35)" }}
              >
                Memuat peta...
              </span>
            </div>
          )}
          <iframe
            src={activeSrc}
            width="100%"
            height="220"
            style={{ border: 0, display: "block" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Peta lokasi ${venue}`}
            onLoad={() => setIframeLoaded(true)}
            onError={() => setIframeError(true)}
          />
        </div>
      ) : (
        /* Fallback: jika iframe gagal, tampilkan placeholder elegan */
        <div
          className="flex flex-col items-center justify-center gap-3"
          style={{
            height: "180px",
            background: "linear-gradient(135deg, rgba(var(--rgb-primary),0.05) 0%, rgba(var(--rgb-primary),0.10) 100%)",
          }}
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: "rgba(var(--rgb-primary),0.12)" }}
          >
            <FaMapMarkerAlt
              className="text-2xl"
              style={{ color: "var(--color-primary)" }}
            />
          </div>
          <p
            className="font-heading font-semibold text-sm text-center px-4"
            style={{ color: "var(--color-dark-mid)" }}
          >
            {venue}
          </p>
          <p
            className="font-sans text-xs text-center px-6"
            style={{ color: "var(--color-dark-light)" }}
          >
            Ketuk tombol di bawah untuk membuka peta
          </p>
        </div>
      )}

      {/* Info venue + tombol */}
      <div className="px-5 py-4">
        <p
          className="font-heading font-semibold text-base mb-1"
          style={{ color: "var(--color-dark-mid)" }}
        >
          {venue}
        </p>
        {address && (
          <p
            className="font-sans text-xs leading-relaxed mb-3"
            style={{ color: "var(--color-dark-light)" }}
          >
            {address}
          </p>
        )}
        {mapsUrl && (
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-2.5 px-5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-200 hover:shadow-lg active:scale-95"
            style={{
              background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-dark-light) 100%)",
              color: "#FFFFFF",
              boxShadow: "0 4px 14px rgba(var(--rgb-primary),0.30)",
            }}
          >
            <FaMapMarkerAlt className="text-xs" /> Buka di Google Maps
          </a>
        )}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// Main Component
// ──────────────────────────────────────────────
export default function MapSection({
  variant = "light",
}: {
  variant?: SectionVariant;
}) {
  const [raw, setRaw] = useState<Record<string, string> | null>(null);
  const c = SECTION_COLORS[variant];

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => setRaw(data.settings ?? {}))
      .catch(() => setRaw({}));
  }, []);

  const get = (key: string, fallback: string) => raw?.[key] ?? fallback;

  const sameVenue = get("same_venue", "0") === "1";
  const akadVenue = get("akad_venue", "Masjid Raya Baiturrahmah");
  const akadAddress = get("akad_address", "");
  const akadMapsUrl = get("akad_maps_url", "");
  const akadEmbedUrl = get("akad_embed_url", "");
  const resepsiVenue = get("resepsi_venue", "Gedung Serbaguna Minang Fantasi");
  const resepsiAddress = get("resepsi_address", "");
  const resepsiMapsUrl = get("resepsi_maps_url", "");
  const resepsiEmbedUrl = get("resepsi_embed_url", "");

  return (
    <section
      id="map"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer
        config={getSectionOrnament("corner")}
        variant={variant}
      />

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-80 h-80 rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary),0.08)" }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary),0.08)" }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Section header */}
        <ScrollReveal direction="up" duration={0.85} className="text-center mb-10">
          <p
            className="font-sans text-xs tracking-[0.4em] uppercase mb-3"
            style={{ color: c.label }}
          >
            Lokasi Acara
          </p>
          <h2
            className="font-script mb-4"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 4rem)",
              color: c.titleScript,
            }}
          >
            Peta Lokasi
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <FaMapMarkerAlt
              className="text-sm"
              style={{ color: c.dividerIcon }}
            />
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
        </ScrollReveal>

        {/* Map tiles */}
        <ScrollReveal direction="up" duration={0.9}>
          {sameVenue ? (
            /* Venue sama → 1 map */
            <div className="max-w-lg mx-auto">
              <MapTile
                label="Akad Nikah & Resepsi"
                venue={akadVenue}
                address={akadAddress}
                mapsUrl={akadMapsUrl}
                embedUrl={akadEmbedUrl}
              />
            </div>
          ) : (
            /* Venue beda → 2 map berdampingan */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MapTile
                label="Akad Nikah"
                venue={akadVenue}
                address={akadAddress}
                mapsUrl={akadMapsUrl}
                embedUrl={akadEmbedUrl}
              />
              <MapTile
                label="Resepsi Pernikahan"
                venue={resepsiVenue}
                address={resepsiAddress}
                mapsUrl={resepsiMapsUrl}
                embedUrl={resepsiEmbedUrl}
              />
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
