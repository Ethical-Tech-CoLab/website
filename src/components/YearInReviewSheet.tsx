import type { CSSProperties, ReactNode } from "react";
import type { TableData } from "@/content/publications/types";
import {
  SITE_URL,
  type YearInReview,
  type YirBlock,
  type YirFeature,
  type YirImage,
  type YirThumb,
} from "@/content/publications/year-in-review-2026";
import { asset } from "@/lib/asset";

/**
 * The Annual Review on a sheet of paper.
 *
 * One component renders the post on the site, the printable edition the PDF
 * is made from, and the HTML the "Copy for email" button puts on the
 * clipboard. That last use is why every rule is an inline style rather than a
 * class: Gmail drops stylesheets on paste and keeps inline styles. Classes
 * are still set, so the page and the print route can adjust layout per
 * medium, but nothing depends on them to look right.
 *
 * Do not use <header> or <footer> in here: the /print layout hides both
 * globally to remove the site chrome.
 */

// The light theme's tokens (docs/DESIGN-SYSTEM.md §1.2), on a warm paper
// ground. The signature lime fails contrast as text on light, so it is used
// only as a highlighter behind ink, the way ::selection uses it; text accents
// take the darker olive.
export const PAPER = {
  ground: "#fdfcf8",
  ink: "#1a1020",
  body: "#2b2233",
  muted: "#5f5768",
  rule: "#e4dfe9",
  olive: "#5f6b00",
  lime: "#c8f04b",
  purple: "#3b1878",
  lilac: "#f4f0fa",
  poster: "#241a35",
  posterInk: "#f3eefb",
  posterMuted: "#bdb3cc",
} as const;

// Named families with safe fallbacks, so the email keeps its shape where the
// webfonts cannot load: condensed faces commonly installed come before any
// wide sans, which would wrap the display sizes. The page declares both
// faces with @font-face.
export const HEAD_FONT =
  "'Bebas Neue', 'Arial Narrow', 'Roboto Condensed', Oswald, Impact, sans-serif";
export const MONO_FONT =
  "'Space Mono', ui-monospace, Menlo, Consolas, 'Courier New', monospace";

/** @font-face rules for the faces the sheet names, from public/fonts. */
export function sheetFontFaces() {
  const face = (family: string, file: string, weight: number, style = "normal") =>
    `@font-face{font-family:'${family}';src:url('${asset(`/fonts/${file}`)}') format('woff2');font-weight:${weight};font-style:${style};font-display:swap}`;
  return [
    face("Bebas Neue", "bebas-neue-latin-400.woff2", 400),
    face("Space Mono", "space-mono-latin-400.woff2", 400),
    face("Space Mono", "space-mono-latin-700.woff2", 700),
    face("Space Mono", "space-mono-latin-400-italic.woff2", 400, "italic"),
    face("Space Mono", "space-mono-latin-700-italic.woff2", 700, "italic"),
  ].join("\n");
}

type Mode = "web" | "print";

/** Render ==marked== spans as the lime highlighter. */
function inline(text: string): ReactNode {
  const parts = text.split(/==(.+?)==/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span
        key={i}
        style={{
          backgroundColor: PAPER.lime,
          color: PAPER.ink,
          padding: "0 3px",
        }}
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
}

const link: CSSProperties = {
  color: PAPER.purple,
  textDecoration: "underline",
};

const p: CSSProperties = { margin: "0 0 14px", color: PAPER.body };

/** An <img> that works on the site, in print, and in an email: the src
 *  resolves under the base path here, and data-abs carries the absolute URL
 *  the copy button swaps in. */
function SheetImage({ image, style }: { image: YirImage; style?: CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export, and the tag must survive being copied into an email
    <img
      src={asset(image.src)}
      data-abs={`${SITE_URL}${image.src}`}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        border: 0,
        ...style,
      }}
    />
  );
}

function Table({ table }: { table: TableData }) {
  return (
    <div className="yir-table" style={{ margin: "8px 0 18px", overflowX: "auto" }}>
      {table.caption && (
        <p
          style={{
            margin: "0 0 8px",
            fontSize: 11,
            lineHeight: 1.5,
            color: PAPER.muted,
          }}
        >
          {table.caption}
        </p>
      )}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 12.5,
          lineHeight: 1.5,
        }}
      >
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th
                key={h}
                scope="col"
                style={{
                  textAlign: "left",
                  verticalAlign: "bottom",
                  padding: "8px 10px",
                  backgroundColor: PAPER.lilac,
                  borderBottom: `2px solid ${PAPER.olive}`,
                  color: PAPER.ink,
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td
                  key={c}
                  style={{
                    padding: "8px 10px",
                    verticalAlign: "top",
                    borderBottom: `1px solid ${PAPER.rule}`,
                    color: c === 0 ? PAPER.ink : PAPER.body,
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Gallery({ items, caption }: { items: YirThumb[]; caption?: string }) {
  return (
    <div className="yir-gallery" style={{ margin: "18px 0 22px" }}>
      <table
        role="presentation"
        style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}
      >
        <tbody>
          <tr>
            {items.map((item, i) => (
              <td
                key={item.src}
                style={{
                  verticalAlign: "top",
                  paddingLeft: i === 0 ? 0 : 6,
                  paddingRight: i === items.length - 1 ? 0 : 6,
                }}
              >
                <a href={item.href} style={{ display: "block", textDecoration: "none" }}>
                  <SheetImage
                    image={item}
                    style={{
                      borderRadius: 8,
                      border: `1px solid ${PAPER.rule}`,
                    }}
                  />
                  <span
                    style={{
                      display: "block",
                      marginTop: 6,
                      fontSize: 11,
                      lineHeight: 1.4,
                      color: PAPER.purple,
                      textDecoration: "underline",
                    }}
                  >
                    {item.label}
                  </span>
                </a>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      {caption && (
        <p style={{ margin: "8px 0 0", fontSize: 11, color: PAPER.muted }}>
          {caption}
        </p>
      )}
    </div>
  );
}

const kickerChip: CSSProperties = {
  display: "inline-block",
  backgroundColor: PAPER.lime,
  color: PAPER.ink,
  fontSize: 10.5,
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  padding: "3px 9px",
  borderRadius: 999,
};

function Feature({ feature }: { feature: YirFeature }) {
  return (
    <div
      className="yir-feature"
      style={{
        margin: "22px 0 24px",
        border: feature.highlight
          ? `2px solid ${PAPER.lime}`
          : `1px solid ${PAPER.rule}`,
        borderRadius: 14,
        overflow: "hidden",
        backgroundColor: "#ffffff",
      }}
    >
      {feature.preview ? (
        <SheetImage image={feature.preview} />
      ) : (
        // No social preview exists for this project yet, so it gets a
        // composed card in the poster style rather than an empty frame.
        <div
          className="yir-card-head"
          style={{
            backgroundColor: PAPER.poster,
            color: PAPER.posterInk,
            padding: "30px 26px 26px",
          }}
        >
          <p
            style={{
              margin: 0,
              color: PAPER.lime,
              fontSize: 11,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            {feature.kicker}
          </p>
          <h3
            style={{
              margin: "10px 0 0",
              fontFamily: HEAD_FONT,
              fontWeight: 400,
              fontSize: 42,
              lineHeight: 0.95,
              textTransform: "uppercase",
              letterSpacing: "0.01em",
              color: PAPER.posterInk,
            }}
          >
            {feature.title}
          </h3>
          {feature.credit && (
            <p
              style={{
                margin: "10px 0 0",
                fontSize: 12,
                lineHeight: 1.5,
                color: PAPER.posterMuted,
              }}
            >
              {feature.credit}
            </p>
          )}
          <div
            style={{
              marginTop: 14,
              width: 64,
              height: 5,
              backgroundColor: PAPER.lime,
            }}
          />
        </div>
      )}

      <div style={{ padding: "20px 24px 22px" }}>
        {/* With a preview, the title block follows the image; a typographic
            card already carries it. */}
        {feature.preview && (
          <>
            <span style={kickerChip}>{feature.kicker}</span>
            <h3
              style={{
                margin: "12px 0 0",
                fontFamily: HEAD_FONT,
                fontWeight: 400,
                fontSize: feature.highlight ? 34 : 28,
                lineHeight: 1,
                textTransform: "uppercase",
                letterSpacing: "0.02em",
                color: PAPER.ink,
              }}
            >
              {feature.title}
            </h3>
            {feature.credit && (
              <p
                style={{
                  margin: "8px 0 0",
                  fontSize: 12,
                  lineHeight: 1.5,
                  color: PAPER.purple,
                }}
              >
                {feature.credit}
              </p>
            )}
          </>
        )}

        <div style={{ marginTop: feature.preview ? 14 : 0 }}>
          {feature.body.map((para, i) => (
            <p key={i} style={p}>
              {inline(para)}
            </p>
          ))}
        </div>

        {feature.findings && (
          <div style={{ margin: "4px 0 14px" }}>
            {feature.findingsLabel && (
              <p
                style={{
                  margin: "0 0 8px",
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: PAPER.olive,
                }}
              >
                {feature.findingsLabel}
              </p>
            )}
            <ul style={{ margin: 0, paddingLeft: 20, color: PAPER.body, listStyleType: "disc" }}>
              {feature.findings.map((f, i) => (
                <li key={i} style={{ margin: "0 0 8px" }}>
                  {inline(f)}
                </li>
              ))}
            </ul>
          </div>
        )}

        {feature.note && (
          <p
            style={{
              margin: "6px 0 14px",
              paddingTop: 10,
              borderTop: `1px solid ${PAPER.rule}`,
              fontSize: 11.5,
              lineHeight: 1.55,
              color: PAPER.muted,
            }}
          >
            {feature.note}
          </p>
        )}

        <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.8 }}>
          {feature.links.map((l, i) => (
            <span key={l.href}>
              {i > 0 && (
                <span aria-hidden style={{ color: PAPER.muted }}>
                  {"  ·  "}
                </span>
              )}
              <a href={l.href} style={link}>
                {l.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

function Block({ block }: { block: YirBlock }) {
  if (typeof block === "string") {
    return <p style={p}>{inline(block)}</p>;
  }
  if ("lead" in block) {
    return (
      <p style={p}>
        <span style={{ color: PAPER.olive, fontWeight: 700 }}>{block.lead}</span>{" "}
        {inline(block.text)}
      </p>
    );
  }
  if ("list" in block) {
    return (
      <div style={{ margin: "0 0 14px" }}>
        {block.intro && <p style={p}>{block.intro}</p>}
        <ul style={{ margin: 0, paddingLeft: 20, color: PAPER.body, listStyleType: "disc" }}>
          {block.list.map((item, i) => (
            <li key={i} style={{ margin: "0 0 8px" }}>
              {inline(item)}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if ("table" in block) return <Table table={block.table} />;
  if ("quote" in block) {
    return (
      <blockquote
        className="yir-quote"
        style={{
          margin: "22px 0",
          padding: "14px 20px",
          borderLeft: `5px solid ${PAPER.lime}`,
          backgroundColor: PAPER.lilac,
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: HEAD_FONT,
            fontSize: 26,
            lineHeight: 1.1,
            textTransform: "uppercase",
            letterSpacing: "0.02em",
            color: PAPER.purple,
          }}
        >
          {block.quote}
        </p>
        {block.cite && (
          <p
            style={{
              margin: "6px 0 0",
              fontSize: 11,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: PAPER.muted,
            }}
          >
            {block.cite}
          </p>
        )}
      </blockquote>
    );
  }
  if ("feature" in block) return <Feature feature={block.feature} />;
  if ("gallery" in block) {
    return <Gallery items={block.gallery} caption={block.caption} />;
  }
  return (
    <p style={{ ...p, fontSize: 11.5, color: PAPER.muted }}>{block.note}</p>
  );
}

const eyebrow: CSSProperties = {
  margin: 0,
  fontSize: 11,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: PAPER.muted,
};

const h2: CSSProperties = {
  margin: "4px 0 6px",
  fontFamily: HEAD_FONT,
  fontWeight: 400,
  fontSize: 34,
  lineHeight: 1,
  textTransform: "uppercase",
  letterSpacing: "0.02em",
  color: PAPER.ink,
};

const sectionNumber: CSSProperties = {
  margin: 0,
  fontSize: 12,
  letterSpacing: "0.12em",
  color: PAPER.olive,
};

export function YearInReviewSheet({
  report,
  mode = "web",
  id,
}: {
  report: YearInReview;
  mode?: Mode;
  id?: string;
}) {
  // Three across, as a table, so the grid survives being pasted into email.
  const statCols = 3;
  const statRows: (typeof report.stats)[] = [];
  for (let i = 0; i < report.stats.length; i += statCols) {
    statRows.push(report.stats.slice(i, i + statCols));
  }

  return (
    <article
      id={id}
      className="yir-sheet"
      lang="en"
      style={{
        backgroundColor: mode === "print" ? "#ffffff" : PAPER.ground,
        color: PAPER.ink,
        fontFamily: MONO_FONT,
        fontSize: 14,
        lineHeight: 1.65,
        textAlign: "left",
      }}
    >
      {/* Masthead */}
      <div className="yir-masthead">
        <p style={eyebrow}>
          <span
            aria-hidden
            style={{
              display: "inline-block",
              width: 9,
              height: 9,
              marginRight: 8,
              backgroundColor: PAPER.lime,
              verticalAlign: "middle",
            }}
          />
          {report.kicker} · {report.org}
        </p>
        <h1
          className="yir-title"
          style={{
            margin: "16px 0 0",
            fontFamily: HEAD_FONT,
            fontWeight: 400,
            fontSize: 72,
            lineHeight: 0.92,
            textTransform: "uppercase",
            letterSpacing: "0.01em",
            color: PAPER.ink,
          }}
        >
          {report.title.replace(report.titleEm, "").trim()}{" "}
          <span style={{ color: PAPER.olive }}>{report.titleEm}</span>
        </h1>
        <div
          style={{
            marginTop: 14,
            width: 96,
            height: 6,
            backgroundColor: PAPER.lime,
          }}
        />
        <p
          className="yir-subtitle"
          style={{
            margin: "16px 0 0",
            fontFamily: HEAD_FONT,
            fontSize: 22,
            lineHeight: 1.15,
            textTransform: "uppercase",
            letterSpacing: "0.03em",
            color: PAPER.muted,
          }}
        >
          {report.subtitle}
        </p>
        <p style={{ margin: "16px 0 0", fontSize: 12, color: PAPER.muted }}>
          {report.date} · Edition {report.version} · Compiled{" "}
          {report.compiled}
        </p>
        <p style={{ margin: "2px 0 0", fontSize: 12, color: PAPER.muted }}>
          {report.authors}
        </p>
      </div>

      {/* Abstract */}
      <div
        style={{
          margin: "26px 0 0",
          padding: "2px 0 2px 18px",
          borderLeft: `3px solid ${PAPER.olive}`,
        }}
      >
        <p
          style={{
            margin: "0 0 6px",
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: PAPER.olive,
          }}
        >
          Abstract
        </p>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.7, color: PAPER.ink }}>
          {report.abstract}
        </p>
      </div>

      {/* Key figures */}
      <table
        role="presentation"
        className="yir-stats"
        style={{
          width: "100%",
          margin: "28px 0 6px",
          borderCollapse: "separate",
          borderSpacing: "0 0",
          tableLayout: "fixed",
        }}
      >
        <tbody>
          {statRows.map((row, r) => (
            <tr key={r}>
              {row.map((stat, c) => (
                <td
                  key={stat.value}
                  style={{
                    verticalAlign: "top",
                    padding: `12px ${c === row.length - 1 ? 0 : 14}px 14px 0`,
                    borderTop: `1px solid ${PAPER.rule}`,
                  }}
                >
                  <p
                    className="yir-stat-value"
                    style={{
                      margin: 0,
                      fontFamily: HEAD_FONT,
                      fontSize: 46,
                      lineHeight: 1,
                      color: PAPER.olive,
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    style={{
                      margin: "6px 0 0",
                      fontSize: 11.5,
                      lineHeight: 1.45,
                      color: PAPER.muted,
                    }}
                  >
                    {stat.label}
                  </p>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Contents. In-page anchors mean nothing in an email, so the copy
          button leaves this out. */}
      <nav
        aria-label="Contents"
        data-email-skip
        className="yir-contents"
        style={{
          margin: "18px 0 0",
          padding: "14px 18px",
          border: `1px solid ${PAPER.rule}`,
          borderRadius: 12,
          backgroundColor: "#ffffff",
        }}
      >
        <p style={{ ...eyebrow, fontSize: 10.5 }}>Contents</p>
        <ol
          style={{
            margin: "8px 0 0",
            padding: 0,
            listStyle: "none",
            columns: 2,
            columnGap: 24,
            fontSize: 12.5,
            lineHeight: 1.9,
          }}
        >
          {report.sections.map((s) => (
            <li key={s.id} style={{ breakInside: "avoid" }}>
              <a
                href={`#${s.id}`}
                style={{ color: PAPER.body, textDecoration: "none" }}
              >
                <span style={{ color: PAPER.olive }}>{s.number}</span>{" "}
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Body */}
      {report.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="yir-section"
          style={{ margin: "40px 0 0", scrollMarginTop: 96 }}
        >
          <div className="yir-section-head">
            <p style={sectionNumber}>{section.number}</p>
            <h2 className="yir-h2" style={h2}>
              {section.title}
            </h2>
            {section.partner && (
              <p
                style={{
                  margin: "0 0 14px",
                  fontSize: 12,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: PAPER.purple,
                }}
              >
                <span
                  aria-hidden
                  style={{
                    display: "inline-block",
                    width: 8,
                    height: 8,
                    marginRight: 8,
                    backgroundColor: PAPER.lime,
                    verticalAlign: "middle",
                  }}
                />
                {section.partner}
              </p>
            )}
          </div>
          <div style={{ marginTop: section.partner ? 0 : 12 }}>
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        </section>
      ))}

      {/* Acknowledgements */}
      <section className="yir-section" style={{ margin: "40px 0 0" }}>
        <p style={sectionNumber}>Thanks</p>
        <h2 className="yir-h2" style={h2}>
          Acknowledgements
        </h2>
        <p style={{ ...p, marginTop: 12 }}>{report.acknowledgements}</p>
      </section>

      {/* References */}
      <section
        id="references"
        className="yir-section yir-references"
        style={{ margin: "36px 0 0" }}
      >
        <p style={sectionNumber}>References</p>
        <h2 className="yir-h2" style={h2}>
          Sources
        </h2>
        <ol
          style={{
            margin: "12px 0 0",
            paddingLeft: 32,
            listStyleType: "decimal",
            fontSize: 11.5,
            lineHeight: 1.55,
            color: PAPER.body,
          }}
        >
          {report.references.map((r, i) => (
            <li key={i} style={{ margin: "0 0 6px" }}>
              {r.url ? (
                <a href={r.url} style={link}>
                  {r.ref}
                </a>
              ) : (
                r.ref
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Colophon */}
      <div
        style={{
          margin: "32px 0 0",
          paddingTop: 14,
          borderTop: `1px solid ${PAPER.rule}`,
          fontSize: 10.5,
          lineHeight: 1.6,
          color: PAPER.muted,
        }}
      >
        <p style={{ margin: "0 0 6px" }}>
          {report.kicker} · {report.title} · Edition {report.version} ·{" "}
          <a href={report.url} style={link}>
            {report.url}
          </a>
        </p>
        <p style={{ margin: 0 }}>{report.disclaimer}</p>
      </div>
    </article>
  );
}
