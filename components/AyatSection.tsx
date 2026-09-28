"use client";

// components/AyatSection.tsx
// Section ayat suci Al-Qur'an pembuka — Basmalah + QS Ar-Rum: 21
// Tampil sebelum section profil mempelai

import { type SectionVariant, SECTION_BG, SECTION_COLORS } from "@/lib/section-variants";
import SectionOrnamentLayer from "./SectionOrnamentLayer";
import FlowerOrnament from "./FlowerOrnament";
import ScrollReveal from "./ScrollReveal";
import { getSectionOrnament } from "@/lib/template-options";

export default function AyatSection({ variant = "light" }: { variant?: SectionVariant }) {
  const c = SECTION_COLORS[variant];

  return (
    <section
      id="ayat"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament("corner")} variant={variant} />
      <FlowerOrnament position="top-left"     size="lg" variant="blue" />
      <FlowerOrnament position="bottom-right" size="lg" variant="blue" />
      <FlowerOrnament position="top-right"    size="sm" variant="navy" />
      <FlowerOrnament position="bottom-left"  size="sm" variant="navy" />

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary),0.05)" }}
        />
      </div>

      <div className="relative max-w-2xl mx-auto text-center">
        <ScrollReveal direction="up" duration={0.85}>
          {/* Basmalah */}
          <p
            className="mb-5"
            style={{
              fontFamily:    "'Scheherazade New', serif",
              fontSize:      "clamp(1.2rem, 4vw, 1.8rem)",
              direction:     "rtl",
              wordSpacing:   "0px",
              letterSpacing: "0px",
              lineHeight:    "2",
              color:         c.label,
            }}
          >
            بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base" style={{ color: c.dividerIcon }}>❧</span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>

          {/* Ayat Arab — QS Ar-Rum: 21 */}
          <p
            className="leading-loose mb-6"
            style={{
              fontFamily:    "'Scheherazade New', serif",
              fontSize:      "clamp(1.2rem, 4vw, 1.7rem)",
              direction:     "rtl",
              wordSpacing:   "0px",
              letterSpacing: "0px",
              lineHeight:    "2.2",
              color:         c.title,
            }}
          >
            وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً ۗاِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ
          </p>

          {/* Terjemahan */}
          <p
            className="font-serif text-sm italic leading-relaxed max-w-md mx-auto mb-3"
            style={{ color: c.subtitle }}
          >
            "Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang."
          </p>

          {/* Sumber */}
          <p
            className="font-sans text-xs tracking-widest uppercase"
            style={{ color: c.label }}
          >
            — Q.S. Ar-Rum: 21
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
