import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { yearInReview2026 as report } from "@/content/publications/year-in-review-2026";
import {
  HEAD_FONT,
  MONO_FONT,
  sheetFontFaces,
} from "@/components/YearInReviewSheet";
import { asset } from "@/lib/asset";

// The Annual Review's social preview, drawn at exactly 1200x630 and captured
// by scripts/render-social-card.mjs into
// public/publications/year-in-review-2026/social-preview.png.
//
// It is held dark like the demo posters (DESIGN-SYSTEM §1.4): a card in a
// feed is artwork, and the dark ground is where the lime reads as the lab's.
// The mosaic uses social previews that already exist for the projects.

export const metadata: Metadata = {
  title: `${report.title} (social card)`,
  robots: { index: false, follow: false },
};

const INK = "#f3eefb";
const MUTED = "#bdb3cc";
const LIME = "#c8f04b";

const figures = [
  { value: "55", label: "public repos" },
  { value: "48", label: "live sites" },
  { value: "20", label: "reports" },
];

function Shot({
  src,
  label,
  style,
  imgHeight = "100%",
}: {
  src: string;
  label: string;
  style: CSSProperties;
  /** Over 100% lets the frame crop the bottom of the art, e.g. a title
   *  baked into a project's own preview. */
  imgHeight?: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        overflow: "hidden",
        borderRadius: 14,
        border: "1px solid rgba(233,228,244,0.22)",
        boxShadow: "0 24px 50px -18px rgba(0,0,0,0.7)",
        ...style,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- captured to a PNG */}
      <img
        src={asset(src)}
        alt=""
        style={{
          display: "block",
          width: "100%",
          height: imgHeight,
          objectFit: "cover",
          objectPosition: "top",
        }}
      />
      <span
        style={{
          position: "absolute",
          left: 10,
          bottom: 10,
          padding: "3px 9px",
          borderRadius: 999,
          background: LIME,
          color: "#141414",
          fontFamily: MONO_FONT,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function AnnualReviewSocialCard() {
  return (
    <>
      <style>{`${sheetFontFaces()}
html, body { margin: 0 !important; overflow: hidden !important; background: #120c1a !important; }
/* The site's reading-progress hairline has nothing to measure here. */
div.fixed.origin-left.bg-accent { display: none !important; }`}</style>
      <div
        role="img"
        aria-label={report.social.image.alt}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: 1200,
          height: 630,
          overflow: "hidden",
          background:
            "radial-gradient(circle at 12% 8%, rgba(123,92,255,0.42), transparent 46%), radial-gradient(circle at 92% 104%, rgba(184,212,0,0.22), transparent 42%), #120c1a",
          fontFamily: MONO_FONT,
          color: INK,
        }}
      >
        {/* Faint rule grid, as under every publication cover */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(233,228,244,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(233,228,244,0.05) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div style={{ position: "absolute", left: 64, top: 54, width: 600 }}>
          <p
            style={{
              margin: 0,
              fontSize: 17,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: 12,
                height: 12,
                marginRight: 12,
                background: LIME,
                verticalAlign: "middle",
              }}
            />
            NYU Ethical Tech CoLab
          </p>
          <p
            style={{
              margin: "18px 0 0",
              fontFamily: HEAD_FONT,
              fontSize: 104,
              lineHeight: 0.88,
              letterSpacing: "0.01em",
              textTransform: "uppercase",
            }}
          >
            Annual Review
          </p>
          <p
            style={{
              margin: 0,
              fontFamily: HEAD_FONT,
              fontSize: 168,
              lineHeight: 0.86,
              color: LIME,
            }}
          >
            2026
          </p>
          <p
            style={{
              margin: "18px 0 0",
              fontSize: 19,
              lineHeight: 1.45,
              color: "#e9e4f4",
            }}
          >
            Agents evacuating four cities. Passports for contested art. The
            femicides New York cannot count.
          </p>
          <div style={{ display: "flex", gap: 40, marginTop: 22 }}>
            {figures.map((f) => (
              <div key={f.label}>
                <p
                  style={{
                    margin: 0,
                    fontFamily: HEAD_FONT,
                    fontSize: 54,
                    lineHeight: 1,
                    color: LIME,
                  }}
                >
                  {f.value}
                </p>
                <p
                  style={{
                    margin: "4px 0 0",
                    fontSize: 13,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: MUTED,
                  }}
                >
                  {f.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <Shot
          src="/repos/3d-agentic-evacuation-simulation.jpg"
          label="3D agentic evacuation"
          style={{ left: 700, top: 56, width: 452, height: 283 }}
        />
        <Shot
          src="/repos/arts-provenance-agent.jpg"
          label="Provenance"
          style={{ left: 700, top: 358, width: 216, height: 150 }}
        />
        <Shot
          src="/publications/year-in-review-2026/previews/felementum.jpg"
          label="Supply chains"
          imgHeight="132%"
          style={{ left: 936, top: 358, width: 216, height: 150 }}
        />

        <div
          style={{
            position: "absolute",
            left: 64,
            right: 48,
            bottom: 34,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            paddingTop: 16,
            borderTop: "1px solid rgba(233,228,244,0.18)",
            fontSize: 15,
            color: MUTED,
          }}
        >
          <span>
            With <span style={{ color: INK }}>Teresa Cantero</span> (UC3M) ·{" "}
            <span style={{ color: INK }}>AABC</span> ·{" "}
            <span style={{ color: INK }}>CATW</span> ·{" "}
            <span style={{ color: INK }}>Genocide Watch</span>
          </span>
          <span style={{ color: LIME }}>Read · copy · download the PDF</span>
        </div>
      </div>
    </>
  );
}
