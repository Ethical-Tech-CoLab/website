import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteCounts } from "@/lib/counts";
import { asset } from "@/lib/asset";

// The site's own social preview — the intended, long-term source for
// public/social-preview.jpg (used by the root layout's openGraph/twitter
// metadata — see src/app/layout.tsx). Capture it with:
//   npm run render:social -- /print/social-card/ public/social-preview.jpg
//
// NOTE: the PNG/JPG committed alongside this route right now was generated
// with an AI image tool instead, as a stopgap — the sandbox this route was
// authored in could not run a production Next.js build or a headless Chrome
// screenshot (see UPDATES-NEEDED.md). Its copy and figures were kept in sync
// with this route by hand. Regenerate it from this route the next time a
// working build + Chrome are available, so the committed asset is actually
// sourced from the app again rather than reproduced by hand.
//
// Modeled on the Annual Review's card (src/app/print/year-in-review-2026/
// social-card/page.tsx): the /print layout strips the real site chrome
// (header, footer, .site-bg, .aura) for printable editions, so this redraws
// the dark ground and gradients by hand rather than relying on them.

export const metadata: Metadata = {
  title: "Social preview card",
  robots: { index: false, follow: false },
};

const INK = "#f3eefb";
const MUTED = "#bdb3cc";
const LIME = "#c8f04b";
const HEAD_FONT =
  "'Bebas Neue', 'Arial Narrow', 'Roboto Condensed', Oswald, Impact, sans-serif";
const MONO_FONT =
  "'Space Mono', ui-monospace, Menlo, Consolas, 'Courier New', monospace";

const figures = [
  { value: String(siteCounts.researchers), label: "researchers" },
  { value: String(siteCounts.openableDemos), label: "demos you can open" },
  { value: String(siteCounts.catalogue), label: "in the catalogue" },
];

function Shot({
  src,
  label,
  style,
}: {
  src: string;
  label: string;
  style: React.CSSProperties;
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
          height: "100%",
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

export default function SiteSocialCard() {
  return (
    <>
      <style>{`
html, body { margin: 0 !important; overflow: hidden !important; background: #120c1a !important; }
/* The site's reading-progress hairline has nothing to measure here. */
div.fixed.origin-left.bg-accent { display: none !important; }`}</style>
      <div
        role="img"
        aria-label="Social card: NYU Ethical Tech CoLab, emerging tech and the human condition. Preview images of the 3D Agentic Evacuation Simulation, the Arts Provenance Agent, and VANGO, with the figures for researchers, demos you can open, and the publications catalogue."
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

        <div style={{ position: "absolute", left: 64, top: 64, width: 600 }}>
          <p
            style={{
              margin: 0,
              fontSize: 15,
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
            NYU CGA × Microsoft
          </p>
          <p
            style={{
              margin: "18px 0 0",
              fontFamily: HEAD_FONT,
              fontSize: 112,
              lineHeight: 0.88,
              letterSpacing: "0.01em",
              textTransform: "uppercase",
            }}
          >
            {site.name}
          </p>
          <p
            style={{
              margin: "10px 0 0",
              fontFamily: HEAD_FONT,
              fontSize: 40,
              lineHeight: 1,
              color: LIME,
              textTransform: "uppercase",
            }}
          >
            {site.tagline}
          </p>
          <p
            style={{
              margin: "20px 0 0",
              fontSize: 18,
              lineHeight: 1.5,
              color: "#e9e4f4",
            }}
          >
            A research collaboration between NYU&apos;s Center for Global
            Affairs and Microsoft — changing the conversation on how people
            are informed, and how emerging technology can be used for good.
          </p>
          <div style={{ display: "flex", gap: 40, marginTop: 24 }}>
            {figures.map((f) => (
              <div key={f.label} style={{ maxWidth: 140 }}>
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
                    fontSize: 12,
                    lineHeight: 1.3,
                    letterSpacing: "0.08em",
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
          label="Evacuation simulation"
          style={{ left: 700, top: 56, width: 452, height: 283 }}
        />
        <Shot
          src="/repos/arts-provenance-agent.jpg"
          label="Provenance"
          style={{ left: 700, top: 358, width: 216, height: 150 }}
        />
        <Shot
          src="/repos/VANGO.jpg"
          label="VANGO"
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
          <span>{site.partnersLine}</span>
          <span style={{ color: LIME }}>
            ethical-tech-colab.github.io/website
          </span>
        </div>
      </div>
    </>
  );
}
