import type { Metadata } from "next";
import { yearInReview2026 as report } from "@/content/publications/year-in-review-2026";
import { YearInReviewSheet, sheetFontFaces } from "@/components/YearInReviewSheet";

// The printed edition of the Annual Review: the same sheet the post and the
// email are made from, set for A4. scripts/render-report-books.mjs prints this
// route to public/publications/year-in-review-2026/report.pdf and rasterizes
// that PDF into the "Read as book" pages.
//
// It has its own route rather than going through /print/[slug] because the
// review is not prose sections alone: it carries social previews, feature
// cards and galleries the generic printable edition has no blocks for.

export const metadata: Metadata = {
  title: `${report.title} (print edition)`,
  // A printable duplicate of a page that is already indexed.
  robots: { index: false, follow: false },
};

export default function AnnualReview2026PrintPage() {
  return (
    <div data-theme="light" className="yir-print">
      <style>{sheetFontFaces() + PRINT_CSS}</style>
      <YearInReviewSheet report={report} mode="print" />
    </div>
  );
}

const PRINT_CSS = `
/* The site's reading-progress hairline would print across the cover. */
div.fixed.origin-left.bg-accent { display: none !important; }

@page { size: 210mm 297mm; margin: 16mm 16mm 18mm; }

/* Chrome leaves background colours out of a PDF unless told otherwise, and
   the highlighter, the poster cards and the table heads are all backgrounds. */
.yir-print, .yir-print * {
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.yir-print { max-width: 178mm; margin: 0 auto; padding: 8mm 0; }
.yir-print .yir-sheet { padding: 0; font-size: 10pt !important; }
.yir-print .yir-title { font-size: 60pt !important; }

/* The masthead, abstract, key figures and contents make the cover. */
.yir-print .yir-contents { break-after: page; }

/* A section's number, title and partner line travel together and with
   what follows. Feature cards may break: holding a page-long card whole left
   half-empty pages behind it. Their parts that read as one unit may not. */
.yir-print .yir-section-head { break-inside: avoid; break-after: avoid; }
.yir-print .yir-feature img,
.yir-print .yir-card-head,
.yir-print .yir-gallery,
.yir-print .yir-quote,
.yir-print .yir-stats,
.yir-print tr,
.yir-print li { break-inside: avoid; }
.yir-print .yir-card-head { break-after: avoid; }
.yir-print .yir-section:not(.yir-references) > div > p { orphans: 3; widows: 3; }
.yir-print img { max-height: 120mm; object-fit: cover; }
`;
