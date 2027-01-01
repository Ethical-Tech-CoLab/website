import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { asset } from "@/lib/asset";

// The home page's share image: the home page, and in front of it the Lower
// Manhattan run of the 3D Agentic Evacuation Simulation. Capture it with:
//   npm run build
//   npm run render:social -- /print/social-card/ public/social-preview.jpg
//
// The site window is a live iframe of "/", so a new capture always shows the
// current header, type and colours. The simulation is a separate app, so it is
// a still of `?city=nyc` at its default settings, paused at T+01:44 with the
// side panels hidden and the map's own credit left in.

export const metadata: Metadata = {
  title: "Social preview card",
  robots: { index: false, follow: false },
};

const SITE = { width: 1440, height: 980, shownAt: 805 };

function Window({
  style,
  children,
}: {
  style: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        overflow: "hidden",
        borderRadius: 14,
        border: "1px solid rgba(233,228,244,0.28)",
        boxShadow: "0 30px 60px -14px rgba(0,0,0,0.8)",
        background: "#1d1530",
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          height: 26,
          padding: "0 12px",
        }}
      >
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#5b4a86",
            }}
          />
        ))}
      </div>
      {children}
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
        aria-label="The NYU Ethical Tech CoLab home page, and in front of it the 3D Agentic Evacuation Simulation running in Lower Manhattan."
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: 1200,
          height: 630,
          overflow: "hidden",
          background:
            "radial-gradient(circle at 18% 0%, rgba(123,92,255,0.55), transparent 55%), radial-gradient(circle at 100% 100%, rgba(184,212,0,0.18), transparent 45%), #120c1a",
        }}
      >
        <Window style={{ left: 28, top: 28, width: SITE.shownAt, height: 574 }}>
          <iframe
            src={asset("/")}
            title="Home page"
            tabIndex={-1}
            style={{
              display: "block",
              width: SITE.width,
              height: SITE.height,
              border: 0,
              transform: `scale(${SITE.shownAt / SITE.width})`,
              transformOrigin: "0 0",
            }}
          />
        </Window>

        <Window style={{ left: 656, top: 163, width: 516, height: 439 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- captured to an image */}
          <img
            src={asset("/evacuation-lower-manhattan.jpg")}
            alt=""
            style={{ display: "block", width: "100%" }}
          />
        </Window>
      </div>
    </>
  );
}
