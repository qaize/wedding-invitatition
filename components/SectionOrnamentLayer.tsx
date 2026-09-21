"use client";

"use client";

// components/SectionOrnamentLayer.tsx
// Layer ornamen dekoratif yang di-overlay di atas section content.
// Diaktifkan/dinonaktifkan berdasarkan section_ornament setting.
// Tidak mengubah layout existing — murni decorative via absolute positioning.

import { type SectionOrnamentOption } from "@/lib/template-options";

interface SectionOrnamentLayerProps {
  config: SectionOrnamentOption;
  variant?: "light" | "dark";
}

export default function SectionOrnamentLayer({
  config,
  variant = "light",
}: SectionOrnamentLayerProps) {
  if (!config.showCornerFlowers && !config.showDividerFlowers && !config.showDotPattern) {
    return null;
  }

  const opacity = variant === "dark" ? 0.25 : 0.35;

  return (
    <>
      {/* Dot pattern background layer */}
      {config.showDotPattern && (
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(var(--rgb-primary),${opacity}) 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
            opacity: 0.08,
          }}
        />
      )}

      {/* Ornamen sudut — FlowerOrnament-style menggunakan SVG inline sederhana */}
      {config.showCornerFlowers && (
        <>
          {/* Sudut kiri atas */}
          <div
            className="absolute top-0 left-0 pointer-events-none z-0"
            style={{ width: 80, height: 80, opacity: opacity * 0.9 }}
            aria-hidden="true"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <path d="M4 76 Q24 56 40 40" stroke="var(--color-primary-light)" strokeWidth="1.2" opacity="0.6" />
              <path d="M4 76 Q16 48 36 32" stroke="var(--color-primary)" strokeWidth="0.8" opacity="0.4" />
              {/* Bunga kecil */}
              <g transform="translate(40,40)">
                {[0,60,120,180,240,300].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <ellipse key={i} cx={Math.cos(rad)*6} cy={Math.sin(rad)*6} rx="4" ry="2.5"
                      fill={i%2===0 ? "var(--color-primary-light)" : "var(--color-primary)"}
                      opacity="0.7"
                      transform={`rotate(${deg} ${Math.cos(rad)*6} ${Math.sin(rad)*6})`} />
                  );
                })}
                <circle cx="0" cy="0" r="3" fill="var(--color-primary)" opacity="0.85" />
              </g>
              {/* Bunga kecil ke-2 */}
              <g transform="translate(24,55)">
                {[0,72,144,216,288].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <ellipse key={i} cx={Math.cos(rad)*4} cy={Math.sin(rad)*4} rx="3" ry="1.8"
                      fill={i%2===0 ? "var(--color-primary)" : "var(--color-primary-light)"}
                      opacity="0.6"
                      transform={`rotate(${deg} ${Math.cos(rad)*4} ${Math.sin(rad)*4})`} />
                  );
                })}
                <circle cx="0" cy="0" r="2" fill="var(--color-primary-light)" opacity="0.8" />
              </g>
              <circle cx="14" cy="68" r="1.5" fill="var(--color-primary)" opacity="0.45" />
              <circle cx="55" cy="28" r="1" fill="var(--color-primary-light)" opacity="0.5" />
            </svg>
          </div>

          {/* Sudut kanan atas */}
          <div
            className="absolute top-0 right-0 pointer-events-none z-0"
            style={{ width: 80, height: 80, opacity: opacity * 0.9 }}
            aria-hidden="true"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ transform: "scaleX(-1)" }}>
              <path d="M4 76 Q24 56 40 40" stroke="var(--color-primary-light)" strokeWidth="1.2" opacity="0.6" />
              <path d="M4 76 Q16 48 36 32" stroke="var(--color-primary)" strokeWidth="0.8" opacity="0.4" />
              <g transform="translate(40,40)">
                {[0,60,120,180,240,300].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <ellipse key={i} cx={Math.cos(rad)*6} cy={Math.sin(rad)*6} rx="4" ry="2.5"
                      fill={i%2===0 ? "var(--color-primary-light)" : "var(--color-primary)"}
                      opacity="0.7"
                      transform={`rotate(${deg} ${Math.cos(rad)*6} ${Math.sin(rad)*6})`} />
                  );
                })}
                <circle cx="0" cy="0" r="3" fill="var(--color-primary)" opacity="0.85" />
              </g>
              <g transform="translate(24,55)">
                {[0,72,144,216,288].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <ellipse key={i} cx={Math.cos(rad)*4} cy={Math.sin(rad)*4} rx="3" ry="1.8"
                      fill={i%2===0 ? "var(--color-primary)" : "var(--color-primary-light)"}
                      opacity="0.6"
                      transform={`rotate(${deg} ${Math.cos(rad)*4} ${Math.sin(rad)*4})`} />
                  );
                })}
                <circle cx="0" cy="0" r="2" fill="var(--color-primary-light)" opacity="0.8" />
              </g>
              <circle cx="14" cy="68" r="1.5" fill="var(--color-primary)" opacity="0.45" />
              <circle cx="55" cy="28" r="1" fill="var(--color-primary-light)" opacity="0.5" />
            </svg>
          </div>

          {/* Sudut kiri bawah */}
          <div
            className="absolute bottom-0 left-0 pointer-events-none z-0"
            style={{ width: 80, height: 80, opacity: opacity * 0.9 }}
            aria-hidden="true"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ transform: "scaleY(-1)" }}>
              <path d="M4 76 Q24 56 40 40" stroke="var(--color-primary-light)" strokeWidth="1.2" opacity="0.6" />
              <path d="M4 76 Q16 48 36 32" stroke="var(--color-primary)" strokeWidth="0.8" opacity="0.4" />
              <g transform="translate(40,40)">
                {[0,60,120,180,240,300].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <ellipse key={i} cx={Math.cos(rad)*6} cy={Math.sin(rad)*6} rx="4" ry="2.5"
                      fill={i%2===0 ? "var(--color-primary-light)" : "var(--color-primary)"}
                      opacity="0.7"
                      transform={`rotate(${deg} ${Math.cos(rad)*6} ${Math.sin(rad)*6})`} />
                  );
                })}
                <circle cx="0" cy="0" r="3" fill="var(--color-primary)" opacity="0.85" />
              </g>
              <circle cx="14" cy="68" r="1.5" fill="var(--color-primary)" opacity="0.45" />
            </svg>
          </div>

          {/* Sudut kanan bawah */}
          <div
            className="absolute bottom-0 right-0 pointer-events-none z-0"
            style={{ width: 80, height: 80, opacity: opacity * 0.9 }}
            aria-hidden="true"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ transform: "scale(-1,-1)" }}>
              <path d="M4 76 Q24 56 40 40" stroke="var(--color-primary-light)" strokeWidth="1.2" opacity="0.6" />
              <g transform="translate(40,40)">
                {[0,60,120,180,240,300].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <ellipse key={i} cx={Math.cos(rad)*6} cy={Math.sin(rad)*6} rx="4" ry="2.5"
                      fill={i%2===0 ? "var(--color-primary-light)" : "var(--color-primary)"}
                      opacity="0.7"
                      transform={`rotate(${deg} ${Math.cos(rad)*6} ${Math.sin(rad)*6})`} />
                  );
                })}
                <circle cx="0" cy="0" r="3" fill="var(--color-primary)" opacity="0.85" />
              </g>
              <circle cx="14" cy="68" r="1.5" fill="var(--color-primary)" opacity="0.45" />
            </svg>
          </div>
        </>
      )}

      {/* Divider bunga di tengah atas dan bawah section */}
      {config.showDividerFlowers && (
        <>
          {/* Divider atas */}
          <div className="absolute top-6 inset-x-0 flex items-center justify-center gap-3 pointer-events-none z-0 opacity-40">
            <div className="h-px w-24" style={{ background: `rgba(var(--rgb-primary),0.4)` }} />
            <span className="text-sm" style={{ color: "var(--color-primary)" }}>❧</span>
            <div className="h-px w-24" style={{ background: `rgba(var(--rgb-primary),0.4)` }} />
          </div>
          {/* Divider bawah */}
          <div className="absolute bottom-6 inset-x-0 flex items-center justify-center gap-3 pointer-events-none z-0 opacity-40">
            <div className="h-px w-24" style={{ background: `rgba(var(--rgb-primary),0.4)` }} />
            <span className="text-sm" style={{ color: "var(--color-primary)" }}>❧</span>
            <div className="h-px w-24" style={{ background: `rgba(var(--rgb-primary),0.4)` }} />
          </div>
        </>
      )}
    </>
  );
}
