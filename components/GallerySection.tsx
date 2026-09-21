"use client";

// components/GallerySection.tsx
// Galeri foto — fetch dari /api/photos — tema Soft Blue Elegance

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { FaExpand, FaImages, FaSpinner } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";
import { type SectionVariant, SECTION_BG, SECTION_COLORS } from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import { getSectionOrnament } from "@/lib/template-options";

interface Photo {
  id: number;
  cloudinary_id: string;
  url: string;
  caption: string;
  sort_order: number;
}

// Placeholder saat DB masih kosong
const PLACEHOLDER_PHOTOS: Photo[] = [
  { id: 1, cloudinary_id: "", url: "https://picsum.photos/id/1045/900/1200", caption: "Momen pre-wedding di taman",      sort_order: 0 },
  { id: 2, cloudinary_id: "", url: "https://picsum.photos/id/1031/900/600",  caption: "Potret romantis di tepi danau",   sort_order: 1 },
  { id: 3, cloudinary_id: "", url: "https://picsum.photos/id/1021/900/1200", caption: "Bana & Mona di Jam Gadang",        sort_order: 2 },
  { id: 4, cloudinary_id: "", url: "https://picsum.photos/id/1060/900/900",  caption: "Senyum bahagia bersama",          sort_order: 3 },
  { id: 5, cloudinary_id: "", url: "https://picsum.photos/id/137/900/1200",  caption: "Bersanding di bawah bunga",       sort_order: 4 },
  { id: 6, cloudinary_id: "", url: "https://picsum.photos/id/119/900/600",   caption: "Momen kebersamaan",               sort_order: 5 },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden:   { opacity: 0, scale: 0.9, filter: "blur(5px)" },
  visible:  { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function GallerySection({ variant = "dark" }: { variant?: SectionVariant }) {
  const [photos, setPhotos]         = useState<Photo[]>([]);
  const [loading, setLoading]       = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [visible, setVisible]       = useState(true);
  const c = SECTION_COLORS[variant];
  const [sectionOrnamentKey, setSectionOrnamentKey] = useState("corner");

  useEffect(() => {
    // Cek flag visibilitas dari settings
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        const s: Record<string, string> = data.settings ?? {};
        setVisible(s.show_section_galeri !== "0");
      
        // Baca section_ornament
        const s2 = data.settings ?? {};
        setSectionOrnamentKey(s2.section_ornament || "corner");
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("/api/photos")
      .then((r) => r.json())
      .then((data) => {
        // Jika DB kosong, tampilkan placeholder
        setPhotos(data.photos?.length > 0 ? data.photos : PLACEHOLDER_PHOTOS);
      })
      .catch(() => setPhotos(PLACEHOLDER_PHOTOS))
      .finally(() => setLoading(false));
  }, []);

  const openLightbox = (index: number) => {
    setPhotoIndex(index);
    setLightboxOpen(true);
  };

  // Format untuk yet-another-react-lightbox
  const slides = photos.map((p) => ({ src: p.url, alt: p.caption || "Foto" }));

  if (!visible) return null;

  return (
    <section
      id="galeri"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament(sectionOrnamentKey)} variant={variant} />
      {/* Background ornamen */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl" style={{ background: "rgba(var(--rgb-primary),0.10)" }} />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full blur-3xl" style={{ background: "rgba(var(--rgb-primary-light),0.10)" }} />
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle, var(--color-primary) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <ScrollReveal direction="up" duration={0.8} className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaImages className="text-base" style={{ color: c.label }} />
          </div>
          <p className="font-sans text-xs tracking-[0.4em] uppercase mb-3" style={{ color: c.label }}>
            Momen Kami
          </p>
          <h2
            className="font-script mb-4"
            style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: c.titleScript }}
          >
            Galeri Foto
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base" style={{ color: c.dividerIcon }}>❧</span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>
          <p className="font-serif text-sm italic mt-4 max-w-xs mx-auto" style={{ color: c.subtitle }}>
            Setiap foto menyimpan kenangan yang tak ternilai.
          </p>
        </ScrollReveal>

        {/* Loading state */}
        {loading ? (
          <div className="flex justify-center py-16">
            <FaSpinner className="animate-spin text-3xl" style={{ color: "var(--color-primary)" }} />
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3"
            style={{ gridAutoRows: "160px" }}
          >
            {photos.map((photo, index) => {
              const isTall = index === 0 || index === 4;
              return (
                <motion.div
                  key={photo.id}
                  variants={itemVariants}
                  onClick={() => openLightbox(index)}
                  className="group relative overflow-hidden cursor-pointer rounded-xl"
                  style={{
                    gridRow:   isTall ? "span 2" : "span 1",
                    border:    "1px solid rgba(var(--rgb-primary),0.2)",
                    boxShadow: "0 2px 16px rgba(var(--rgb-dark-mid),0.08)",
                  }}
                >
                  <Image
                    src={photo.url}
                    alt={photo.caption || `Foto ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 33vw"
                  />

                  {/* Overlay hover — navy/biru */}
                  <div className="absolute inset-0 transition-all duration-300 flex flex-col items-center justify-center gap-2 bg-transparent group-hover:bg-[rgba(var(--rgb-dark),0.55)]">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-1">
                      <FaExpand className="text-xl drop-shadow-lg" style={{ color: "#93C5FD" }} />
                      {photo.caption && (
                        <p className="font-sans text-white/90 text-xs text-center px-2 max-w-[120px] leading-tight">
                          {photo.caption}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Border hover biru */}
                  <div className="absolute inset-0 rounded-xl border-2 border-transparent transition-all duration-300 pointer-events-none group-hover:border-[rgba(var(--rgb-primary),0.6)]" />
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={photoIndex}
        styles={{
          container: { backgroundColor: "rgba(15, 35, 64, 0.96)" },
        }}
      />
    </section>
  );
}




