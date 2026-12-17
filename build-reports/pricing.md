# /pricing build report

**Status:** done, with open items (listed below).

**Branch:** build/home (as asked; not pushed).

## Breakpoints
- **Desktop (1440):** built from the design (Figma "Pricing", 3279:4290).
- **Tablet (601–900):** derived, no design.
- **Phone (≤600):** derived, no design.

## Built
The page uses the home page's scale (max-90: layout at 90% on the 1660px scale, text at Figma's exact px from 1440 up). It also reuses the home page's parts: section head, rows, buttons, eyebrow, notch, CTA and footer.

| # | Section (Figma) | Status | Height at 1440 (built / Figma) |
|---|---|---|---|
| 1 | Hero (3279:4316) | matching | 457 / 449 |
| 2 | Plans (3279:4338) | matching | 578 / 574 |
| 3 | Compare plans (3279:4426) | matching | 1279 / 1273 |
| 4 | Sandbox sizes (3279:4621) | matching | 661 / 661 |
| 5 | Past the plan (3279:4705) | matching | 748 / 744 |
| 6 | CTA (3282:239) | matching | 561 / 561 |
| 7 | Footer (3282:259) | as on the home page | — |

The height differences come from the buttons being 36px tall rather than Figma's 32px, the height set for the home page; the hero has two buttons, so it is 8px taller. Head, card, row and column measurements match Figma within 1px:

- **Heads:** 292 tall; eyebrow 40px down; headline and text 52px up from the bottom; first-line indent 137px.
- **Plan columns:** 348 / 348 / 348 / 346.
- **Plan rows:** 39 each.
- **Comparison rows:** 80 / 57 / 54 / 57.
- **Footnote:** 49.
- **Sizes:** column 318; header 44; rows 68.5.
- **Balance:** figures at 171 / 171 / 192.

## Derived layouts
Rules are from CLAUDE.md, the same ones the home page follows.

- **Hero:** head, then text. The decorative glyph strip is dropped below 900px. The two buttons go full width.
- **Plans:** the lead (label and note) comes first.
  - Tablet: Starter and Essentials sit two to a row, and Pro spans both on its side (name, price and button on the left, tiers on the right).
  - Phone: one column.
- **Compare:**
  - Tablet: fits, with the feature column at 30% and its text wrapping; plan names may wrap.
  - Phone: scrolls sideways inside its frame, with the feature column pinned.
- **Sizes:** notes and button first, then the table.
  - Tablet: the headers wrap.
  - Phone: the table scrolls sideways, with the size column pinned.
- **Balance:** the note first.
  - Tablet: the three figures across.
  - Phone: the three figures stacked.

Screenshots: `build-reports/pricing/tablet-768.png`, `tablet-1024.png`, `phone-375.png`, `phone-320.png`.

## Components
- **Reused:**
  - `SectionHead` (modules/home-v2), `Eyebrow`, `Notch`, `ScrambleButton`, `SplitHeading`
  - `CtaSection` (+ INNER_PAGE_CTA), `SiteFooter` with the home page's footer data
  - `initNotchSlide`
- **New:**
  - `src/modules/pricing-v2/` (data.ts, components/sections.tsx, pricing-page.tsx, pricing-effects.tsx)
  - `styles/pricing.css` and `styles/responsive.css`
  - asset `public/assets/img/pricing-v2/hero-strip.webp`
- **Old page:** `src/modules/pricing` is left in place, unused; the route now renders pricing-v2.

## Decisions
- **Buttons:** 36px tall, as on the home page (Figma 32px).
- **No scroll fill:** paragraphs show at once, as on the home page. Headlines rise and labels decode.
- **Headlines:** each line is kept whole on desktop (`nowrap`). The browser sets Bounded slightly wider than Figma, which broke "One powerful sandbox" onto a third line. The home page's features headline does the same.
- **Footer:** the home page's ("Talk to us" → /contact). Figma's pricing frame still shows "Create a sandbox".
- **CTA:** keeps the "Get started" eyebrow at the top of its card, as Figma draws it here.
- **Plan buttons:** "Start on Starter", "Choose Essentials" and "Choose Pro" are buttons with no destination, as on the old pricing page.
- **Docs link:** "Read the docs" goes to the same place as the nav's Docs link (/#hero).
- **Hero strip:** Figma's exported row, a single image with its fade already applied.
- **Nav:** the Sign in cell is 1px wider on this page, so its rule meets the heads' column line.

## Open items
- **Motion:** none beyond the shared start-up and the plans' sliding cream corner.
- **Figma differences:**
  - The hero strip has no live glyph field (the home hero has one).
  - The comparison table has no hover states (none drawn).

## Not verified
- Real-device Safari; WebKit in Playwright matches Chromium within 6px per section.
- Real touch devices.

## Noticed, not touched
- The old `src/modules/pricing` styles are still imported in globals.css but no longer used by any route.
