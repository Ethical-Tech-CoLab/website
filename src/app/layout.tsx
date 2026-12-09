import type { Metadata } from "next";
import { Bebas_Neue, Space_Mono } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteBackground } from "@/components/SiteBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
// IntroCurtain (the "Tap to enter" splash) removed — visitors land directly on
// the site. Component preserved at src/components/IntroCurtain.tsx to re-enable.

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  // next/font otherwise builds its metric-adjusted "Space Mono Fallback" face
  // from Arial, which then supplies any glyph the latin subset leaves out —
  // arrows, the play triangle, the close cross — in a proportional face inside
  // monospace text. Naming a monospace fallback keeps those glyphs in kind.
  fallback: [
    "ui-monospace",
    "Cascadia Mono",
    "Segoe UI Mono",
    "DejaVu Sans Mono",
    "Menlo",
    "Consolas",
    "monospace",
  ],
});

const SITE_TITLE = "NYU Ethical Tech CoLab · Emerging Tech, Human Condition";
const SITE_DESCRIPTION =
  "A research collaboration between NYU's Center for Global Affairs and Microsoft, exploring tech interventions for migration, forced labor, IDPs and refugees.";

// Absolute og:image and url, not metadataBase-relative: the root
// metadataBase below names a custom domain that does not currently resolve
// (BACKLOG §8), so a relative image path would resolve to a dead link when a
// crawler tries to load it. Same workaround as the Annual Review page
// (src/app/publications/year-in-review-2026/page.tsx). Once the domain
// resolves, this and metadataBase should both move back to it together.
const SITE_URL = "https://ethical-tech-colab.github.io/website";
const socialImage = `${SITE_URL}/social-preview.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL("https://ethicaltechlab.org"),
  title: {
    default: SITE_TITLE,
    template: "%s · NYU Ethical Tech CoLab",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "NYU Ethical Tech CoLab",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 800,
        alt: "NYU Ethical Tech CoLab: emerging tech, human condition. A research collaboration between NYU and Microsoft, beside an evacuation-simulation dashboard graphic and the figures 23 researchers, 25 demos, 31 reports.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [socialImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        data-theme="dark"
        suppressHydrationWarning
        className={`${bebasNeue.variable} ${spaceMono.variable} h-full antialiased`}
      >
        <head>
          {/* Dark is the flagship theme: default to it unless the visitor has
              explicitly chosen light before. Applied pre-paint to avoid a flash. */}
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
            }}
          />
        </head>
        <body className="min-h-full flex flex-col bg-background text-foreground">
          <SiteBackground />
          <ScrollProgress />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </body>
      </html>
    </ViewTransitions>
  );
}
