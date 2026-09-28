"use client";

// components/AyatSection.tsx
// Section ayat suci Al-Qur'an pembuka — Basmalah + QS Ar-Rum: 21
// Tampil sebelum section profil mempelai
// Mobile: full-screen (min-h-dvh), konten terpusat vertikal & horizontal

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
      className="relative flex flex-col items-center justify-center overflow-hidden
                 min-h-dvh px-6 py-16
                 md:min-h-0 md:py-24 md:px-8"
      style={{ background: SECTION_BG[variant] }}
    >
      <SectionOrnamentLayer config={getSectionOrnament("corner")} variant={variant} />

      {/* Ornamen bunga sudut — ukuran lebih besar di mobile */}
      <FlowerOrnament position="top-left"     size="lg" variant="blue" />
      <FlowerOrnament position="bottom-right" size="lg" variant="blue" />
      <FlowerOrnament position="top-right"    size="sm" variant="navy" />
      <FlowerOrnament position="bottom-left"  size="sm" variant="navy" />

      {/* Background glow blob */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[min(700px,120vw)] h-[min(700px,120vw)] rounded-full blur-3xl"
          style={{ background: "rgba(var(--rgb-primary),0.06)" }}
        />
      </div>

      {/* Konten utama — terpusat, tidak terpotong di layar kecil */}
      <div className="relative z-10 w-full max-w-xl mx-auto text-center flex flex-col items-center justify-center gap-0">
        <ScrollReveal direction="up" duration={0.85}>

          {/* Basmalah */}
          <p
            className="mb-5 leading-loose"
            style={{
              fontFamily:    "'Scheherazade New', serif",
              fontSize:      "clamp(1.4rem, 6vw, 2rem)",
              direction:     "rtl",
              lineHeight:    "2.2",
              color:         c.label,
            }}
          >
            بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-7">
            <div className="h-px w-16" style={{ background: c.divider }} />
            <span className="text-base" style={{ color: c.dividerIcon }}>❧</span>
            <div className="h-px w-16" style={{ background: c.divider }} />
          </div>

          {/* Ayat Arab — QS Ar-Rum: 21 */}
          <p
            className="leading-loose mb-6"
            style={{
              fontFamily:    "'Scheherazade New', serif",
              fontSize:      "clamp(1.3rem, 5.5vw, 1.9rem)",
              direction:     "rtl",
              lineHeight:    "2.4",
              color:         c.title,
            }}
          >
            وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً ۗاِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ
          </p>

          {/* Divider bawah */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12" style={{ background: c.divider }} />
            <span className="text-xs" style={{ color: c.dividerIcon }}>✦</span>
            <div className="h-px w-12" style={{ background: c.divider }} />
          </div>

          {/* Terjemahan */}
          <p
            className="font-serif text-sm italic leading-relaxed max-w-sm mx-auto mb-4 px-2"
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
