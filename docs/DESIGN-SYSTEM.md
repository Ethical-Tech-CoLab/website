# Ethical Tech CoLab — Design System & Site Map

The complete, replicable specification for the ETC website (NYU CGA × Microsoft).
Every color, token, typeface, and structural rule is recorded here with its
rationale, so the identity can be rebuilt in any codebase, not just this Next.js app.

- **Source of truth for tokens:** [`src/app/globals.css`](../src/app/globals.css)
- **Fonts wired in:** [`src/app/layout.tsx`](../src/app/layout.tsx)
- **Nav & content model:** [`src/content/site.ts`](../src/content/site.ts)
- **Interactive guide:** [design-system.html](https://ethical-tech-colab.github.io/website/design-system.html)
  (also linked from the website footer). Start with [menu](https://ethical-tech-colab.github.io/website/design-system.html#navigation),
  [3D cards](https://ethical-tech-colab.github.io/website/design-system.html#cards),
  and [footer](https://ethical-tech-colab.github.io/website/design-system.html#footer).

Palette origin: the *Summer '26 Tech Rehearsal* deck — a near-black purple
ground, a signature lime accent, and an electric-violet glow. Dark is the
flagship theme; light is a daylight inversion that keeps the same identity.

---

## 1. Color

Colors are defined as CSS custom properties on `:root`/`[data-theme="dark"]`
and overridden under `[data-theme="light"]`. Components read them through the
`@theme inline` mapping (Tailwind v4), never as raw hex.

### 1.1 Dark theme (flagship, default)

| Token | Hex / value | Role |
|---|---|---|
| `--background` | `#120c1a` | Page ground — near-black purple |
| `--surface` | `#1b1226` | Raised surfaces, nav on scroll |
| `--card` | `#201630` | Card fills |
| `--secondary` | `#3b1878` | Deep purple fill / secondary emphasis |
| `--foreground` | `#f3eefb` | Primary text (near-white lilac) |
| `--muted` | `rgba(233,228,244,0.52)` | Secondary text |
| `--border` | `rgba(139,92,246,0.26)` | Purple-tinted hairline (matches deck panels) |
| `--border-strong` | `rgba(200,240,75,0.4)` | Lime-tinted emphasis border |
| `--accent` | `#c8f04b` | **Signature lime** — buttons, links, emphasis |
| `--accent-ink` | `#141414` | Near-black ink that sits ON lime |
| `--glow` | `#7b5cff` | Electric-violet radial glow |
| `--glow-2` | `#b8d400` | Olive secondary glow |
| `--grain-opacity` | `0.04` | Film-grain overlay strength |

### 1.2 Light theme (daylight inversion)

Keeps the purple/lime identity; the accent flips to a **darker olive** so it
stays legible on a light ground (lime-on-white fails contrast).

| Token | Hex / value | Role |
|---|---|---|
| `--background` | `#f5f2f9` | Page ground — faint lilac white |
| `--surface` | `#ffffff` | Raised surfaces |
| `--card` | `#ffffff` | Card fills |
| `--secondary` | `#e4dcf3` | Soft purple fill |
| `--foreground` | `#1a1020` | Primary text (near-black purple) |
| `--muted` | `rgba(26,16,32,0.6)` | Secondary text |
| `--border` | `rgba(59,24,120,0.18)` | Purple hairline |
| `--border-strong` | `rgba(95,107,0,0.5)` | Olive emphasis border |
| `--accent` | `#5f6b00` | Darker lime/olive for contrast on light |
| `--accent-ink` | `#ffffff` | White ink on the olive accent |
| `--glow` | `#6d28d9` | Violet glow |
| `--glow-2` | `#7c9a00` | Olive secondary glow |
| `--grain-opacity` | `0.03` | Slightly lighter grain on light |

### 1.3 Chart series (validated, per-theme)

Two categorical slots in fixed order, snapped to a step that clears the palette
checks against `--card`: lightness band, chroma floor, CVD separation, contrast.
The UI accent `#c8f04b` (L≈0.90) is too loud next to violet, so charts use a
**darker lime step**, re-validated per theme rather than flipped.

| Token | Dark | Light | Role |
|---|---|---|---|
| `--chart-1` | `#89a000` | `#5f6b00` | Series 1 (lime step) |
| `--chart-2` | `#7b5cff` | `#6d28d9` | Series 2 (violet) |
| `--chart-track` | `rgba(233,228,244,0.1)` | `rgba(26,16,32,0.1)` | Unfilled bar track |
| `--chart-wash` | `rgba(137,160,0,0.22)` | `rgba(95,107,0,0.18)` | Range wash |

### 1.4 Demo posters (intentionally NOT themed)

A poster is artwork; artwork doesn't invert when the page around it does. Held
dark in both modes so the catalogue wall reads as one set and titles keep
contrast. Light mode without these washed the posters to near-white.

| Token | Value | Role |
|---|---|---|
| `--poster-ground` | `#241a35` | Poster background (both themes) |
| `--poster-ink` | `#f3eefb` | Poster text |
| `--poster-ink-muted` | `rgba(233,228,244,0.62)` | Poster secondary text |
| `--poster-accent` | `#c8f04b` | Poster keeps the lime in both themes |
| `--poster-accent-ink` | `#141414` | Ink on poster accent |

### 1.5 Rules

- **`::selection`** paints `--accent` background with `--background` text.
- **`.display-em`** — the emphasis word inside a heading — is set in `--accent`.
- Theme is applied **pre-paint** by an inline script in `<head>` reading
  `localStorage.theme` (defaults to `dark`) to avoid a flash of the wrong theme.

---

## 2. Typography

Two Google fonts, loaded via `next/font/google` and exposed as CSS variables.

| Role | Family | Weight/style | Variable | Notes |
|---|---|---|---|---|
| Display / headings | **Bebas Neue** | 400 | `--font-bebas` → `--font-heading`/`--font-serif` | Condensed. `h1–h3` use it, `letter-spacing: 0.02em`, `font-weight: 400` |
| Body / UI / mono | **Space Mono** | 400, 700, normal + italic | `--font-space-mono` → `--font-sans`/`--font-mono` | Body font is the monospace — a deliberate editorial choice |

> Note: `--font-sans` **is** Space Mono. The site runs monospace body copy by
> design; there is no separate sans face.

### Fluid display scale (`clamp(min, vw, max)`)

| Class | Size | Line-height | Letter-spacing |
|---|---|---|---|
| `.fluid-hero` | `clamp(3.25rem, 11vw, 9rem)` | `0.9` | `-0.01em` |
| `.fluid-h2` | `clamp(2rem, 4.6vw, 3.5rem)` | `0.98` | — |

---

## 3. Atmosphere & effects

The "not-templated" layer. All defined in `globals.css`.

| Effect | Class / hook | What it does |
|---|---|---|
| Film grain | `body::after` | Tiled SVG turbulence, `mix-blend-mode: overlay`, opacity `--grain-opacity` |
| Photographic ground | `.site-bg` (+ `SiteBackground.tsx`) | Greenwich Village / NYU photo, grayscale 0.62, contrast 1.08, opacity 0.22, under a purple scrim; light: grayscale 0.7, contrast 1.06, opacity 0.18 |
| Ambient aura | `.aura` | Two blurred radial pools (`--glow`, `--glow-2`), blur 110px, rotate over 48s |
| Frosted glass | `.glass` | `backdrop-filter: blur(14px) saturate(1.3)`; solid `--background` fallback |
| Card cursor-glow | `.card-glow` | Lime radial follows cursor via `--mx/--my` |
| 3D tilt | `.tilt-scene` / `.tilt-card` / `.depth` / `.tilt-glare` | Perspective 900px, violet drop-shadow on hover, specular sheen |
| Wireframe globe | `.globe-*` | 280px, spins 14s; explicit 0→180→360 keyframes so it never renders static |
| CTA sweep | `.btn-sweep` | White gradient wipes across on hover |
| Link underline | `.link-underline` | Accent underline grows 0→100% on hover |
| Scroll/reveal | `.diagram-live`, `@keyframes reveal-up`, `Reveal.tsx` | Draw-in strokes, pop-in nodes, translateY reveals |

**Motion easing signature:** `cubic-bezier(0.16, 1, 0.3, 1)` (a soft overshoot),
used across sweeps, underlines, and diagram draws.

**Reduced motion:** `@media (prefers-reduced-motion: reduce)` collapses
animation/transition durations to ~0; the aura stops. `Tilt3D` also guards
pointer updates with `useReducedMotion`. Reusable implementations must disable
rotation on touch/no-hover devices too, while keeping links and static
focus feedback available.

---

## 4. Layout tokens

| Concern | Value |
|---|---|
| Primary container | `max-w-6xl` (nav, most sections) |
| Reading measure | `max-w-2xl` (body copy — keeps ~65ch) |
| Wide content | `max-w-4xl` |
| Horizontal padding | `px-6` |
| Nav | `sticky top-0 z-50`, `.glass`, `border-b border-border`, `py-4` |
| Corner radius | pills (`rounded-full`) for nav items & CTAs; `rounded-xl` for menus/cards |
| Z-index ladder | site-bg `-1` · content `0` · aura `0` · nav `50` · grain `60` |

---

## 5. Interaction recipes (required for replication)

The supplied references show three signature components, not merely a palette.
The [live guide](https://ethical-tech-colab.github.io/website/design-system.html)
has interactive specimens plus pinned states so these behaviors can be inspected
without hunting across pages. These specimens are maintained examples, not
automatically generated production components. Numeric values below come from
the linked production sources; keyboard/focus parity and touch guards are
requirements for reuse, not a claim that every existing component already
implements them.

### 5.1 Translucent navigation, type, and selection (reference 1)

Sources: [`SiteHeader.tsx`](../src/components/SiteHeader.tsx),
[`.glass`, `.btn-sweep`, and `::selection`](../src/app/globals.css).

| Concern / state | Exact treatment |
|---|---|
| Header structure | Sticky `top:0`, z-index 50, 1px `--border` bottom rule; container 72rem, horizontal padding 24px, vertical padding 16px |
| Glass at rest **and on scroll** | `color-mix(in oklab, var(--background) 62%, transparent)`; `backdrop-filter:blur(14px) saturate(1.3)` plus WebKit prefix; unsupported blur uses solid `--background` |
| Brand | 32px square logo, 10px gap; Space Mono 14px, semibold/bold, uppercase, `.18em` tracking |
| Nav item | Space Mono 14px; pill padding 6px 12px; inactive `--muted`, active/hover `--foreground`; no accent fill for active navigation |
| Portfolio dropdown | Opens on pointer hover; SVG chevron rotates 180°; panel offset 8px, minimum width 180px, glass fill, 12px radius, 1px border, 4px internal padding; items 8px 12px, 8px radius, muted → foreground with `--surface` hover fill |
| Close behavior | Pointer leave, outside pointer-down, Escape, and route change close the production dropdown |
| Contact | Accent fill + accent-ink text; 6px 16px pill padding, hover scale 1.03; white 55% sweep moves -120% → 120% over 550ms with `cubic-bezier(.16,1,.3,1)` |
| Heading vs UI | Bebas Neue 400 for display; Space Mono 400/700 for body, nav, and buttons. Do not replace the body with a proportional sans face |
| Native text selection | `::selection { background:var(--accent); color:var(--background); }`; distinct from selected navigation |

The glass needs visible content **behind** it. A transparent bar over a flat
background will not reproduce the reference. Retain the photograph, scrim, and
subtle aura; do not make the header opaque after scrolling.

For reuse: expose a keyboard-operable disclosure with `aria-expanded` and
`aria-controls`; Tab reaches every link, Enter/Space opens, Escape closes and
returns focus. Do not rely only on hover. Preserve the Portfolio overview link
alongside a disclosure if adopting this pattern in a real navigation. At narrow
widths use the site's
[`MobileNavSidebar`](../src/components/MobileNavSidebar.tsx), not a clipped
desktop row. The guide wraps its demonstration row rather than duplicating the
application sidebar.

### 5.2 Cohort card: directional shading and 3D (references 2–3)

Sources: [`CohortsShowcase.tsx`](../src/components/CohortsShowcase.tsx),
[`Tilt3D.tsx`](../src/components/motion/Tilt3D.tsx),
[tilt CSS](../src/app/globals.css).

**Rest**

- `--card` fill; 16px radius; 28px padding; 24px grid gaps; equal-height cards.
- Current: border `color-mix(in oklab, var(--accent) 60%, transparent)`;
  filled accent Current pill with background-color ink.
- Past: `--border` border; outlined muted Past pill.
- Title: Bebas Neue 400, 30px (36px from 640px), line-height 1,
  letter-spacing `.06em`. Body and links: Space Mono 14px.
- Accent tagline and bullets; muted explanatory copy; primary filled pill and
  secondary outlined pill anchored to the bottom (`margin-top:auto`).

**Pointer hover / move**

1. Outer `.tilt-scene` sets `perspective:900px`. Inner `.tilt-card` preserves 3D.
2. Normalize pointer position into `px, py ∈ [0,1]`.
   With cohort `max=7`:
   `rotateX=(.5-py)*2*7`, `rotateY=(px-.5)*2*7`, in degrees.
   Top-left targets (+7°, -7°); bottom-right (-7°, +7°); center (0°, 0°).
   The generic `Tilt3D` default is 9°, but the cohort overrides it to 7°.
3. Animate with springs: stiffness 170, damping 16, mass 0.5.
4. Set `--gx/--gy` to the pointer percentages and `--gop` to 1.
   `.tilt-glare::after` paints
   `radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.18), transparent 45%)`.
   Its opacity transition is 300ms ease; z-index 5 and `pointer-events:none`
   keep the light above the surface without blocking actions.
5. Hover shadow:

   ```css
   box-shadow:
     0 30px 60px -20px color-mix(in oklab, var(--glow) 45%, transparent),
     0 12px 24px -12px rgba(0, 0, 0, .5);
   ```

   Shadow fades over 300ms ease. Past borders brighten to foreground at 25%;
   Current retains the lime border.
6. Pointer leave resets rotation targets to zero and glare opacity to zero.
   Pointer cancellation should reset too. In new implementations, measure
   coordinates against the untransformed scene and clamp to [0,1] so the tilt
   does not change its own pointer bounds.

**Do not flatten or conflate the effects.** A generic hover color, scale, or
shadow alone is not the reference interaction. The white directional sheen is
distinct from the optional `.card-glow` lime radial: 220px circle, accent at
14%, transparent at 60%, 350ms opacity fade on hover/focus-within.
`.depth` (38px) / `.depth-sm` (20px) are optional translateZ utilities; the
cohort cards do not use them.

**Accessible reuse**

- Touch/no-hover: no pointer-driven rotation; every link still works.
- Reduced motion: no rotation, moving sheen, or spring animation; retain static
  emphasis, badges, and focus.
- Keyboard: focus the actual links, not a fake clickable card container. Use an
  accent outline plus static sheen/shadow for `:focus-within`; do not rotate the
  card just because a link has focus.
- The guide offers Live pointer / Rest / Tilt + sheen controls. The pinned state
  lets keyboard users inspect the shading, and suppresses rotation when reduced
  motion is enabled. It uses a small standalone spring integrator with the same
  tuning; production uses Motion's `useSpring`.

### 5.3 Footer: lab shell and project adaptations (references 4–5)

Sources: [`SiteFooter.tsx`](../src/components/SiteFooter.tsx),
[`site.footerBlurb`, `site.social`, and `site.legal`](../src/content/site.ts).

| Concern / state | Exact treatment |
|---|---|
| Ground | 1px top `--border`; `--surface` at 40% opacity, over the existing photographic ground (not a solid opaque footer) |
| Container | 72rem maximum width, 24px horizontal padding, 64px vertical padding |
| Columns | At 768px: `1.5fr 1fr 1fr`; below: one column; 40px gaps. Brand/blurb/partners/socials, Navigate, Connect |
| Typography | All Space Mono: brand 16px semibold/bold; blurb/links 14px; uppercase labels, partners, metadata 12px; legal 11px with 1.625 line-height |
| Social controls | 36px circles, 16px SVG icons, 12px gap; resting border + muted ink; hover accent border + accent icon; 150ms color transition |
| Text links | Foreground at 90% → accent on hover; external links have directional markers and safe new-tab attributes |
| Metadata band | After 48px: 1px border, 24px top padding; copyright/current year left, establishment right; stacked below 640px |
| Legal band | After another 24px: 1px border, 24px top padding; paragraphs separated by 12px, muted at 80% |

Give icon-only links accessible names. Reuse the hover treatment for
`:focus-visible` and provide a visible focus outline. Do not display placeholder
social accounts; production filters empty URLs.

For **projects built in the lab**, replace project identity, blurb, navigation,
contact, owner/year, and socials, keeping the footer structure. State the actual
lab relationship and use appropriate project-specific research disclaimers.

For **independent projects informed by the lab**, describe the influence
accurately (for example, "Design informed by the Ethical Tech CoLab"). Do not
copy the NYU/Microsoft affiliation or lab legal statement as if it applied to
the project. Review non-endorsement, experimental/as-is, no-advice, and trademark
notices for the actual project and its owner.

---

## 6. Site map

```
/                         Home — hero, mission/vision, research questions, cohorts, newsletter
│
├── /portfolio            Portfolio overview (research questions → projects explorer)
│     │  ── nav dropdown + SectionTabs mirror these four ──
│     ├── /demos          Live Demos catalogue (poster rail, per-theme + per-semester filters)
│     ├── /publications   Publications catalogue (filter by topic)
│     │     ├── /publications/after-the-corridor
│     │     ├── /publications/ai-carbon-footprint
│     │     ├── /publications/ai-models-research
│     │     ├── /publications/ai-research-assistant
│     │     ├── /publications/cerai
│     │     ├── /publications/digital-provenance-passport
│     │     ├── /publications/diplomatic-simulator
│     │     ├── /publications/ercf
│     │     ├── /publications/erus
│     │     ├── /publications/evacuation-inform-index
│     │     ├── /publications/evacuation-simulation
│     │     ├── /publications/forced-labor-structural-risk-index
│     │     ├── /publications/haste
│     │     ├── /publications/mariupol-severity-model
│     │     ├── /publications/provenance-search
│     │     ├── /publications/vango
│     │     ├── /publications/what-is-ethical-ai
│     │     └── /publications/year-in-review-2026   (paper sheet: copy for email, PDF, LinkedIn share kit)
│     └── /media          Media & moments, past events
│
├── /team                 Team grid + alumni
│     └── /team/[slug]    Individual member page (dynamic)
│
├── /contact              Contact (header CTA button)
│
├── /newsletter           Newsletter archive
│
└── /about                PRESERVED but hidden from nav (page still exists)
```

### Navigation model (`src/content/site.ts` → `nav`)

- **Top nav:** Home · Portfolio (dropdown) · Team · Newsletter, plus a **Contact** pill CTA.
- **Portfolio** is the parent for Live Demos, Publications, and Media — shown as
  a hover dropdown in the header **and** a `SectionTabs` bar on the pages.
- **Cohorts** tab was removed (content moved to Home). **About** is hidden but
  the page is preserved.

### Content architecture

The site is content-driven: all copy lives in `src/content/site.ts` so pages
stay presentational. Key collections:

- `researchAreas` — 4 research questions (Evacuation, Cultural heritage,
  Traceability, Diplomacy), each with sub-projects.
- `publications` — the academic reports, grouped by `publicationTopics`.
- `products` — live demos, filtered by `productThemes` and `productTerms`.
- `archivedProjects` — earlier-cohort work.

---

## 7. How to replicate elsewhere

1. Copy the token blocks in §1 into a `:root` / `[data-theme="light"]` pair.
2. Load **Bebas Neue** (display) + **Space Mono** (body/UI) and map them to
   `--font-heading` and `--font-sans`.
3. Default to dark; apply theme pre-paint from `localStorage` to avoid a flash.
4. Style every element through the tokens — never raw hex.
5. Layer the atmosphere (§3) sparingly: grain + one aura + glass nav is the
   core "signature"; the rest is per-component seasoning.
6. Keep the accent as the single loud element; everything else stays quiet.
7. Implement all three interaction recipes in §5, not merely their static
   appearance. Use the guide's deep links and pinned states in design handoffs.
8. Validate the following before calling an implementation faithful:
   - both themes, with the actual loaded fonts (not only family names in CSS);
   - sticky glass over visible content, active/hover/dropdown navigation,
     Contact sweep, and native selection;
   - pointer corners and center, directional sheen, shadows, and reset on leave;
   - footer icon and text hover/focus plus metadata/legal bands;
   - narrow mobile, keyboard Tab/Enter/Escape, touch/no-hover, reduced motion,
     and unsupported-backdrop-filter fallback;
   - honest project attribution and correct routes under the deployment base path.

### Guide maintenance

[`public/design-system.html`](../public/design-system.html) is the published
source. Its same-origin Latin fonts in [`public/fonts/`](../public/fonts/) are
copies of the production Bebas Neue and Space Mono subsets, including Space
Mono's 400/700 normal/italic styles, distributed with their SIL OFL licenses.
Font CDNs are not required. Keep the monospace fallback chain for arrows and
other glyphs outside those subsets.

[`docs/design-system.html`](design-system.html) mirrors the public source for
repository preview, adding `<base href="../public/">` for local assets and
pointing icon links at their source files under `src/app/`. The published guide
uses the same exported `icon0.svg`, `icon1.png`, and `apple-icon.png` as the
website; both guide headers use `public/etc-logo.png` at 32px, not a substitute
mark.
After editing, refresh that mirror; the tracked static snapshot is regenerated
using the normal build/snapshot workflow, never hand-edited. If production
component values change, update the corresponding recipe and specimen together.
</content>
</invoke>
