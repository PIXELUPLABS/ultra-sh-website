# Home page (`/`), new layout: Figma "LP V2" (3213:17521)

**Status:** done, with open items (listed below)

## Breakpoints
- Desktop: from the design (1440 frame), on the max-80 scale (`/` is drawn as at 80% zoom, with text at full size).
- Tablet (601–900): derived, no design.
- Phone (≤600): derived, no design.

## Built (section by section, against Figma at 1328px, where the max-80 scale is exactly proportional)
| Section | Figma | Result |
|---|---|---|
| Announcement bar, nav | unchanged shared components | matching |
| 01 Hero: eyebrow, 60px headline, install box, buttons; intro on the right; glyph pattern; lime strip; corner node; status; 2×3 proofs | 3213:17547 | matching (section height 1055 → 1056 scaled) |
| 02 Performance: head; three points beside the benchmark | 3213:17626 | matching (932 → 934) |
| 03 Features: head; feature list and panel; 9px grid backdrop; three "coming" cards; cream notch | 3213:19111 | matching (1278 → 1278) |
| 04 Compare (cream): head; what's included beside the price table; how the prices were checked, with the price card | 3213:19221 | matching (1094 → 1095) |
| 05 CTA | 3213:19499 | matching layout (561 → 563); its live glyph field animates, so it can't match a still frame |
| Footer | unchanged shared component | matching |

## Derived layouts (CLAUDE.md rules)
- **Section heads:** stack, headline first, then the text, which takes a top rule. Display headings are 3rem on tablet and 2.4rem on phones.
- **Hero:**
  - headline, install box, buttons and intro come first;
  - then the glyph pattern as its own full-width row;
  - then the status, then the proofs (three across on tablet, two across on phones).
  - The buttons share a row on tablet and go full width on phones.
- **Performance:** the three points sit side by side on tablet and stack on phones, above the chart. The chart uses the site's own row layout.
- **Features:**
  - the feature list becomes a row of chips that scrolls sideways (filter-list rule), with the open feature's panel below it;
  - the Learn more button goes full width;
  - the grid backdrop shrinks to a 16rem band (it's decorative);
  - the "coming" cards are three across on tablet and stacked on phones.
- **Compare:**
  - "Included" items: two across on tablet, one column on phones.
  - Price table: on tablet it fits, with the provider column at 30% and its names wrapping. On phones it scrolls sideways inside its frame with the provider column pinned (wide-table rule).
  - "How we checked": the notes, a full-width button, then the price card.
- **Screenshots:**
  - `build-reports/home-v2/tablet-768.png`
  - `build-reports/home-v2/phone-375.png`
  - `build-reports/home-v2/phone-320.png`

## Components
- **Reused:**
  - AnnouncementBar, SiteNav, SiteFooter
  - CtaSection (inner pages' copy and art)
  - Eyebrow, ScrambleButton, SplitHeading, GlyphField, Notch, BenchmarkRow
  - InstallBox and its effect (from modules/home)
  - the benchmark chart effect
- **New** (`src/modules/home-v2/`):
  - `home-page.tsx`, `home-effects.tsx`, `data.ts`, `effects.ts` (feature tabs, price bars)
  - `components/` hero-section, performance-section, section-head, features-section, compare-section
  - `styles/home.css`, `styles/responsive.css`
- **Shared change (additive):** `CtaSection` takes an optional `className`, which no other page passes.
- **Assets:** `public/assets/img/home-v2/` holds the hero pattern, layers icon, proof nodes and feature icons. Each feature icon also has a lime "-on" version for the open state, recoloured from the design's own lime icon.

## Decisions
- **Lead column:** the new design uses a 34.8rem lead column, and it's followed exactly. The narrower 28.8rem column from the last change applied to the old layout's classes only; those rules are removed from `styles/scale-modes.css`.
- **Section headlines on desktop:** they scale with the layout (`min(5.6rem, 56px)`), not with the max-80 text multiplier. At full text size they broke a line early, for example three lines at 1728px.
- **Hero headline:** scales with the layout the same way (`min(6rem, 60px)`).
- **Old home page kept:** the /home-5…/home-7 trials keep the first home page (`modules/home`). Only `/` renders the new one.
- **Last "Included" item:** in Figma it has no side padding (12px out of line with the other three). That reads as a slip, so it's aligned with the others.
- **Feature panels:** only "Pause and resume" is drawn. The other five panels use the first home page's copy for each feature.
- **Live glyph fields:** the hero pattern runs a live field like the other heroes, with the still picture as its fallback.
- **Grid backdrop:** the empty backdrop in Features is drawn in CSS from the design's render: 9px cells and faint lines, fading to black at the bottom.
- **Link targets:**
  - "Create a sandbox" links to /pricing, since the page no longer has a pricing section.
  - "Compare prices" links to /#compare.
  - "Learn more" in Features links to /#hero, like the nav's Docs placeholder.
- **"Coming" icons:** shown at 45% opacity, which matches the design's grey on screen.

## Open items
- **Motion:** the hero's intro motion (headline and strip reveal) is not reproduced. Headlines still rise word by word as on every page.
- **"Learn more" target:** the Features button has no real destination yet.

## Not verified
- Real-device Safari. WebKit in Playwright was checked at 1440 and 375: no overflow, no errors.

## Noticed, not touched
- `modules/home/components/hero/hero-section.tsx` still reads `--lead-d` / `--col-d`. They fall back to 0 now that nothing sets them, so they're harmless; they could be removed with the old home page.
