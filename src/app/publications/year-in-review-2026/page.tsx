import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import {
  SITE_URL,
  YEAR_IN_REVIEW_SLUG,
  yearInReview2026 as report,
} from "@/content/publications/year-in-review-2026";
import { ReportBookLink } from "@/components/ReportBookLink";
import { ReportPdfLink } from "@/components/ReportPdfLink";
import { SectionTabs } from "@/components/SectionTabs";
import { Reveal } from "@/components/motion/Reveal";
import { CopyForEmailButton, CopyTextButton } from "@/components/CopyButtons";
import { YearInReviewSheet, sheetFontFaces } from "@/components/YearInReviewSheet";
import { asset } from "@/lib/asset";

const SHEET_ID = "annual-review-sheet";
const socialImage = `${SITE_URL}${report.social.image.src}`;
const linkedInShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(report.url)}`;

// Absolute og:image and url: the root metadataBase names a domain that does
// not currently resolve (BACKLOG §8), and a social preview has to load.
export const metadata: Metadata = {
  title: report.title,
  description: report.social.description,
  openGraph: {
    type: "article",
    url: report.url,
    siteName: "NYU Ethical Tech CoLab",
    title: report.social.title,
    description: report.social.description,
    images: [
      {
        url: socialImage,
        width: report.social.image.width,
        height: report.social.image.height,
        alt: report.social.image.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: report.social.title,
    description: report.social.description,
    images: [socialImage],
  },
};

// The sheet is the email, so its type scale is set inline for a desktop
// reading width. These rules only loosen it on a phone.
const PAGE_CSS = `
${sheetFontFaces()}
.yir-sheet { padding: 52px 52px 44px; }
@media (max-width: 640px) {
  .yir-sheet { padding: 28px 18px; font-size: 13px !important; }
  .yir-sheet .yir-title { font-size: 48px !important; }
  .yir-sheet .yir-h2 { font-size: 28px !important; }
  .yir-sheet .yir-stat-value { font-size: 32px !important; }
  .yir-sheet .yir-contents ol { columns: 1 !important; }
}
.yir-sheet a:focus-visible { outline: 2px solid #5f6b00; outline-offset: 2px; }
`;

const pill =
  "btn-sweep inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-border-strong";
const pillAccent =
  "btn-sweep inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-transform hover:scale-[1.03]";
const smallButton =
  "rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent";

function CopyBlock({
  id,
  title,
  hint,
  text,
  rows,
}: {
  id: string;
  title: string;
  hint: string;
  text: string;
  rows: number;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor={id} className="font-heading text-2xl uppercase tracking-wide">
          {title}
        </label>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted">
            {text.length.toLocaleString("en-US")} characters
          </span>
          <CopyTextButton
            text={text}
            idleLabel={`Copy ${title.toLowerCase()}`}
            className={smallButton}
          />
        </div>
      </div>
      <p className="mt-1 text-xs text-muted">{hint}</p>
      <textarea
        id={id}
        readOnly
        rows={rows}
        value={text}
        className="mt-4 w-full resize-y rounded-xl border border-border bg-background p-4 font-mono text-sm leading-relaxed text-foreground/90 focus:border-accent focus:outline-none"
      />
    </div>
  );
}

export default function AnnualReview2026Page() {
  return (
    <>
      <style>{PAGE_CSS}</style>

      {/* Toolbar. The review's own masthead is on the sheet below, so it
          travels with the copy into an email. */}
      <section className="relative overflow-hidden border-b border-border">
        <span className="aura" />
        <div className="relative mx-auto max-w-4xl px-6 py-12 sm:py-14">
          <Reveal>
            <Link
              href="/publications"
              className="link-underline text-xs uppercase tracking-wider text-muted"
            >
              ← {report.eyebrow}
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-5 max-w-2xl font-heading text-3xl uppercase leading-none tracking-wide sm:text-4xl">
              The year, <span className="display-em">written up</span>.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              {report.social.description}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-7 flex flex-wrap gap-3">
              <CopyForEmailButton targetId={SHEET_ID} className={pillAccent} />
              <ReportPdfLink slug={YEAR_IN_REVIEW_SLUG} />
              <ReportBookLink slug={YEAR_IN_REVIEW_SLUG} title={report.title} />
              <a href="#share-kit" className={pill}>
                LinkedIn share kit <span aria-hidden>↓</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <SectionTabs />

      {/* The paper */}
      <div className="relative overflow-hidden px-3 py-10 sm:px-6 sm:py-16">
        <span className="aura" />
        <div className="relative mx-auto max-w-[860px] overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-black/10">
          <YearInReviewSheet report={report} id={SHEET_ID} />
        </div>
      </div>

      {/* Share kit */}
      <section
        id="share-kit"
        className="scroll-mt-24 border-t border-border bg-surface/40"
      >
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <p className="font-mono text-sm text-accent">Share kit</p>
          <h2 className="mt-2 fluid-h2 font-heading uppercase">
            Post it, <span className="display-em">send it</span>.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            The social card is what LinkedIn shows when the link is shared. The
            blurb and the post are plain text, so they paste cleanly: no
            Unicode bold, CamelCase hashtags for screen readers, and alt text
            for the image if you upload it instead of sharing the link.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div>
              {/* How the shared link will look */}
              <a
                href={linkedInShare}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-accent"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img
                  src={asset(report.social.image.src)}
                  alt={report.social.image.alt}
                  width={report.social.image.width}
                  height={report.social.image.height}
                  className="block h-auto w-full"
                />
                <div className="border-t border-border p-4">
                  <p className="text-sm font-semibold text-foreground group-hover:text-accent">
                    {report.social.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {report.social.description}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                    ethical-tech-colab.github.io
                  </p>
                </div>
              </a>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={linkedInShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pillAccent}
                >
                  Share on LinkedIn <span aria-hidden>↗</span>
                </a>
                <a
                  href={asset(report.social.image.src)}
                  download="ethical-tech-colab-annual-review-2026.png"
                  className={pill}
                >
                  Download the card <span aria-hidden>↓</span>
                </a>
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-heading text-2xl uppercase tracking-wide">
                    Image alt text
                  </p>
                  <CopyTextButton
                    text={report.linkedin.imageAlt}
                    idleLabel="Copy alt text"
                    className={smallButton}
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                  {report.linkedin.imageAlt}
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-border bg-card p-5">
                <p className="font-heading text-2xl uppercase tracking-wide">
                  Suggested mentions
                </p>
                <p className="mt-1 text-xs text-muted">
                  Type @ and the name in LinkedIn to tag each one.
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {report.linkedin.mentions.map((m) => (
                    <li
                      key={m}
                      className="rounded-full border border-border px-3 py-1 text-xs text-foreground/85"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <CopyBlock
                id="linkedin-blurb"
                title="Blurb"
                hint="For a quick share, a comment, or a reshare with your own words on top."
                text={report.linkedin.blurb}
                rows={6}
              />
              <CopyBlock
                id="linkedin-post"
                title="Full post"
                hint="Under LinkedIn's 3,000-character limit. The first two lines show before “see more”."
                text={report.linkedin.post}
                rows={18}
              />
            </div>
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <Link href="/publications" className={pill}>
              <span aria-hidden>←</span> All publications
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
