# Design system — Amine El Gardoum portfolio

A living data environment at night: near-black forest ground, slow emerald-to-lime aurora light, editorial type, and quiet data-interface details. The portfolio is a single dark-first page; light mode is a daylight counterpart, not the default.

## Principles

1. **One world, one accent.** Green is the only chromatic family. Lime is reserved for action and confirmation; emerald and green carry atmosphere. Cyan and teal are deliberately excluded so the palette does not drift into the generic AI-gradient look.
2. **Atmosphere behind, evidence in front.** The animated aurora lives on a fixed background layer and drifts between deep forest and green light. Content sits on quiet framed surfaces with hairline borders; the atmosphere shows through only as a low wash, never as competing noise.
3. **Editorial scale, technical detail.** Bricolage Grotesque carries large statements. Manrope, tabular numerals, uppercase micro-labels and status dots do the instrumentation work.
4. **Motion is weather, not decoration.** Background gradients drift slowly. Content reveals once as it enters the viewport. Nothing loops in the reader's eyeline.
5. **Dark first, light supported.** Dark is the default theme. The hero and contact stages stay dark in light mode, acting as consistent anchors.

## Color

### Dark theme (default)

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#050a07` | Page ground |
| `--bg-elev` | `#08110b` | Chips, elevated controls |
| `--surface` | `#0a140e` | Cards, grouped panels |
| `--surface-2` | `#0f1d14` | Nested surfaces, marks |
| `--surface-3` | `#14271a` | Scrollbar thumb, strong surface |
| `--ink` | `#eaf4ea` | Primary text |
| `--muted` | `#a4b9aa` | Secondary text |
| `--faint` | `#7f9687` | Tertiary counts and labels |
| `--line` | `rgba(170,255,190,0.14)` | Hairline borders |
| `--line-strong` | `rgba(170,255,190,0.30)` | Hover borders |
| `--accent` | `#baff62` | Action, active state, focus |
| `--accent-soft` | `rgba(186,255,98,0.10)` | Accent wash |
| `--accent-contrast` | `#06110a` | Text on accent |

### Light theme

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#edf4ea` | Page ground |
| `--bg-elev` | `#f7fbf4` | Chips |
| `--surface` | `#ffffff` | Cards, grouped panels |
| `--surface-2` | `#e3eee1` | Nested surfaces |
| `--surface-3` | `#d6e6d4` | Strong surface |
| `--ink` | `#0a1a10` | Primary text |
| `--muted` | `#3c5a46` | Secondary text |
| `--faint` | `#566f5f` | Tertiary counts and labels |
| `--line` | `rgba(9,40,22,0.14)` | Hairline borders |
| `--line-strong` | `rgba(9,40,22,0.30)` | Hover borders |
| `--accent` | `#15703e` | Action, active state, focus |
| `--accent-contrast` | `#f4ffe9` | Text on accent |

### Fixed stage palette

Hero and contact panels use the same dark family in both themes:

- Base gradient: `#06110b → #0a2015 / #0b2a1a → #07140d`
- Stage ink: `#eef8ee`; stage muted: `#a9c4b1`; stage border: `rgba(190,255,205,0.16)`
- Stage action: `#baff62`
- Atmospheric gradients: emerald `rgba(52,211,153,·)`, green `rgba(34,197,94,·)`, lime `rgba(163,230,53,·)`

### Gradient rules

- Page atmosphere: three broad diagonal ribbons (blurred, 24–36 s drift) using the `--aurora-1/2/3` washes, over one slow ambient field that tilts between `--ambient-deep` and `--ambient-base` (30 s, ±5% drift). The pointer adds a low-alpha `--cursor-glow` lift. Never place a bright radial spotlight directly behind copy; the ambient and pointer lifts stay at or below 12% accent.
- Hero/contact: soft radial color fields contained inside the panel, plus a linear shade to protect text contrast.
- Section surfaces: translucent framed panels — a 5% accent lift at the top-right over a `--surface` wash from 58% to 42%. The atmosphere remains visible through the frame, but the wash keeps type contrast steady.
- Ambient tokens: dark `--ambient-base #040806`, `--ambient-deep #0a2416`, glows emerald 20% / lime 10%; light `--ambient-base #eef5ea`, `--ambient-deep #d8e9d3`, glows green 10% / 12%. The pointer glow adds at most 12% accent in dark and 7% in light.

### Contrast

All text/background pairs in the shipped tokens meet WCAG AA (4.5:1 for normal text). Verified ratios: dark ink 17.7, dark muted 9.6, dark faint 6.3, dark accent 16.7; light ink 16.0, light muted 6.8, light faint 4.9, light accent 5.5. Stage muted on the hero gradient is 9.1 or better.

## Typography

- **Display:** Bricolage Grotesque, variable 200–800, self-hosted WOFF2. Used for the wordmark, hero statement, section headings, card titles, contact headline and email.
- **Body:** Manrope, variable 200–800, self-hosted WOFF2. Used for all running text, navigation, buttons and labels.
- Both faces are preloaded; `font-display: swap`; Latin and Latin Extended subsets are separate files. Fallbacks are Trebuchet MS / system UI.

| Role | Size | Weight | Notes |
| --- | --- | --- | --- |
| Hero statement | `clamp(3rem, 6.6vw, 6rem)` | 750 | `line-height: 0.94`, tracking `-0.035em`; 2.6rem floor on mobile |
| Section heading | `clamp(2.6rem, 5.4vw, 4.6rem)` | 600 | `line-height: 1`; lime period |
| Contact heading | `clamp(2.8rem, 5.6vw, 4.8rem)` | 600 | `line-height: 0.98` |
| Card title | `clamp(1.3rem, 2.1vw, 1.8rem)` | 600 | One featured/lead card grows to 2.6rem |
| Body | 1rem / 0.92–1.08rem contextual | 400–500 | `line-height: 1.6–1.7` |
| Micro-label | 0.7–0.8rem | 600–750 | Uppercase only for categories and counts; tracking 0.08–0.12em |

Do not use uppercase for sentences or body copy. Numbers in counts, filters and skill totals use `font-variant-numeric: tabular-nums`.

## Shape, spacing, elevation

- Container: `min(100% - 3.5rem, 82rem)`, centered. 2.5rem side gutters under 64rem, 2rem under 48rem.
- Section rhythm: content sections are framed panels with a `margin-top` gap; Projects, About, Skills and Certifications use `.section-frame` with `padding: clamp(2.25rem, 5vw, 4rem) clamp(1.25rem, 3.5vw, 3rem)`. The hero and contact stages act as their own frames, sized to the viewport and content respectively.
- Radii: 28px hero stage and section frames, 24px contact stage, 22px section frames on mobile, 20px portrait/certificate stage, 16px cards/skill groups, 12px certificate slides, 11px contact rows, 9px skill chips, 0.75rem buttons, 999px pills.
- Borders: 1px hairline everywhere; hover raises to `--line-strong` or the accent. No heavy shadows on content cards.
- Elevation: one deep ambient shadow for the hero/contact stages only; everything else is flat. Inner highlights are limited to a 1px top sheen on project image plates.
- Controls: icon buttons 2.5rem (2.4rem mobile); primary buttons at least 2.85rem tall on mobile, 3rem desktop. Minimum 44px touch target for interactive rows.

## Brand mark

- The mark is a lime squircle carrying a Bricolage Grotesque **A** set as a vector path, with a single dark dot at the lower right. The monogram reads “A.” and the dot is the brand's recurring data-point motif. In light mode the tile flips to deep green with a near-white A and dot, driven by `--accent` / `--accent-contrast`.
- Geometry: 40-unit square, 30.6% corner radius; the A occupies a 20-unit width and is optically centred; the dot is 5 units across. Sizes: 36px header, 32px footer, 64px favicon, 180px touch icon.
- Motion: hover/focus lifts the mark 1px and pulses the dot for 0.7s; reduced motion removes both. The mark is decorative (`aria-hidden`); the adjacent wordmark carries the accessible name.
- The wordmark is “Amine El Gardoum.” with a lime period. The same period closes the hero and section headings, so the dot is the identity's smallest repeating unit.
- The mark appears in the header, the footer lockup, the favicon (SVG + PNG), and the 1200×630 social card.

## Motion

- **Aurora:** three fixed blurred ribbons, `translate3d` + `scale` only, 24/30/36 s, alternating, GPU-composited. Beneath them, one oversized ambient field drifts between deep forest and green over 30 s; both layers are decorative and sit behind all content.
- **Pointer glow:** a low-alpha lime/emerald radial follows the pointer with a 0.16 lerp trail; it lives behind content so framed sections light up as the cursor passes. Only attached for fine pointers with hover, hidden on touch and under reduced motion.
- **Hero:** copy rises in 0.8 s with 80–220 ms stagger; portrait fades/scales in 1 s. Both run once on load.
- **Section reveal:** `RevealOnScroll` adds `is-visible` via a shared `IntersectionObserver` when a block is 8% in view; opacity and a 26px rise resolve over 0.7s, then stay put. Project cards stagger by 55ms (capped at 220ms) when the gallery remounts. `:focus-within` reveals immediately for keyboard users.
- **Section seams:** a lime highlight draws across the top edge of each `.section-frame` as the frame enters the lower viewport, reversing on scroll-up; each section heading's lime period settles in on the same pass. Both are scroll-driven CSS with no JS.
- **Certificates:** 4.6 s auto-advance, paused on hover, focus, reduced motion or off-screen; track slide is 0.58 s with an offscreen wrap reset.
- **Skills marquee:** four linear tickers, 3.4 s per chip of loop duration, alternating directions. Rows pause on hover/focus, on the visible Pause control, and under reduced motion (which turns each rail into a wrapped static list).
- **Micro-interactions:** 0.18–0.35 s hover transitions on chips, cards, buttons and the progress bar.
- **Reduced motion:** aurora, ambient field, pointer glow, hero/contact fields, certificate transitions, section seams, data-point settles and smooth scrolling are disabled; reveals resolve immediately without movement.

## Layout and responsive behavior

- Sticky 4.5rem header (4rem mobile) with blur, wordmark, pill navigation, résumé and theme controls, plus a 2px scroll-progress line.
- Desktop: hero 1.05/0.95 split; about 0.9/1.1 split with a sticky intro; skills as four full-width ticker rails with a label column; projects in two columns with a full-width lead card; contact 1.1/0.9 split.
- ≤ 64rem: navigation collapses to the menu toggle; hero becomes one column so the portrait never overlaps the copy; about and contact stack.
- ≤ 48rem: gutters tighten, hero type and buttons scale down, project grid becomes one column, certificate stage widens its active slide to 74%, contact padding drops to 1.35rem, and each skill rail moves its label above the scrolling strip.
- ≤ 30rem: wordmark truncates; card titles and hero-tool labels step down one size.
- Images reserve aspect ratios (portrait 1.18 mobile / 4:3 tablet / tall desktop; project 16:10; certificate 16:10) to avoid layout shift.

## Components

- **Header:** `.site-header`, `.header-inner`, `.desktop-nav`, `.mobile-nav`, `.scroll-progress`, plus the `.brand-mark` / `.wordmark` lockup. Active section is marked with `aria-current`; mobile menu exposes `aria-expanded`.
- **Brand:** `BrandMark` renders the A monogram from a shared vector path; the wordmark appends a lime period. The footer repeats the lockup with a “Data & AI Engineering” micro-label.
- **Hero:** `.hero`, `.hero-panel`, `.hero-copy`, `.hero-portrait`, `.portrait-caption`, `.hero-actions`, `.hero-foot`, `.hero-tools`. Primary action is lime; secondary is a ghost button on the stage.
- **Section frame:** `.section-frame` on Projects, About, Skills and Certifications; the hero and contact stages serve as the frames for their sections. Each frame is a 28px-radius hairline panel (22px mobile) with an inset top sheen and a translucent surface wash that lets the moving atmosphere read through. A `margin-top` gap separates frames.
- **Section heading:** `.section-heading` with display heading, lime period, an optional one-line description / link on the right, and a scroll-driven seam on the frame's top edge above it.
- **Reveal:** `RevealOnScroll` wraps content blocks; `--reveal-delay` staggers list items that share a viewport.
- **Projects:** `.gallery-filters` (accessible pressed-state pills with counts), `.gallery-results`, `.project-card`, `.project-image`, `.project-caption`, `.project-skills`. Category and stack are always visible; the gallery status line is an `aria-live="polite"` region.
- **About:** `.about-grid`, `.about-intro` (sticky), `.about-history` with timeline dots and hairline rows.
- **Skills:** `.skills-marquee` holds four `.skill-rail` tickers (Data Engineering 26, AI & ML 7, Languages & Web 9, Platforms & Tools 11 — 53 total), each with a tabular count and a seamless duplicated track. The duplicate strip is `aria-hidden` with untabbable links. Rows pause on hover/focus; `.skills-pause` is an `aria-pressed` control that stops every rail. Chips show monochrome logos and reveal brand color on hover/focus only; touch devices get the "tap to open documentation" hint.
- **Certificates:** `.certificate-carousel`, `.certificate-stage`, `.certificate-track`, `.certificate-slide`, `.certificate-meta`, arrow controls and caption. The visual track is `aria-hidden`; the caption carries the accessible title, issuer and verification link.
- **Contact:** dark `.contact-panel` with headline, email and the elsewhere list; `.site-footer` carries copyright, build note and back-to-top.
- **Icons:** Lucide for interface; Simple Icons / react-icons for brand profiles and the self-hosted technology sprite.

## Accessibility

- Skip link to `#main-content`; every section is focusable via `tabIndex={-1}` for skip-nav targets.
- Visible `:focus-visible` outline: 2px accent, 4px offset.
- Theme toggle updates `color-scheme`, a `<meta name="theme-color">` and persists to `localStorage`; an inline pre-paint script prevents a light flash for returning light-mode visitors.
- Carousel: labelled group, live caption, keyboard arrow support, pauses on focus/hover, respects reduced motion.
- Skills marquee: decorative duplicate strips are hidden from assistive tech and removed from the tab order; the visible Pause/Play control satisfies the pause requirement for auto-moving content.
- Reveal-on-scroll keeps content in the layout and accessibility tree while animating only opacity and transform; `:focus-within` or the browser's scroll-into-view brings it into the revealed state.
- The pointer glow is decorative (`aria-hidden`), `pointer-events: none`, capped at low alpha, and removed on touch devices and under reduced motion.
- Mobile menu: labelled toggle, `aria-expanded`, hidden state, current-page marking.
- Images carry meaningful alt text or empty alt when decorative; external links announce new-tab behavior.
- `prefers-reduced-motion` disables all ambient and transition motion.

## Content rules

- Factual content comes from `frontend/src/data` and existing site copy. Do not invent metrics, employers, dates, credentials or project outcomes.
- Connective copy may explain real work but must not add claims. Counts (projects, skills, certificates) are derived from data, not hand-written badges.
- Project links, certificate verification links, résumé download and contact addresses remain real destinations.

## Asset provenance

- **Fonts:** Bricolage Grotesque and Manrope, SIL Open Font License, self-hosted in `frontend/public/fonts/`. Latin and Latin Extended subsets only; no third-party font requests at runtime.
- **Portrait:** inherited from the existing site (`frontend/public/images/amine.png`); no generative edits. A WebP sibling (`amine.webp`, 77 KB) is served first, with the PNG fallback retained.
- **Project and certificate imagery:** inherited existing assets in `frontend/public/images/`. Certificate raster sizes range 40–200 KB; they are loaded lazily except the active slide.
- **Brand mark:** authored SVG derived from the Bricolage Grotesque 800 “A” outline, used for the header/footer mark, `favicon.svg`, the 64px `favicon.png`, the 180px `apple-touch-icon.png`, and `og-image.png`. No external logo asset.
- **Social card:** `frontend/public/og-image.png`, 1200×630, generated from the same tokens, type and portrait; referenced by Open Graph and Twitter meta tags.
- **Technology logos:** self-hosted SVG sprite (`frontend/public/icons/technologies.svg`) plus Redpanda PNG. Brand marks belong to their respective owners and are used for identification only.
- **Interface icons:** Lucide (ISC) and Simple Icons via react-icons (CC0); no raster icons.
- **Background:** pure CSS gradients and blur; no image texture, no external artwork.

## Verification

- `npm run lint` and `npm run build` pass in `frontend/`.
- Screens reviewed at 1440×1000 and 390×844 in dark and light, including mobile menu, filters, certificate advance, theme switch and keyboard focus.
- The shipped token pairs were contrast-checked; the automated design detector reports no findings.
