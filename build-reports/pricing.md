# Build report: /pricing

**Status: done, with open items** (no sign-up or docs pages yet for the buttons; see Decisions).

Figma: "Pricing" frame `2728:1317` (1440 × 6111) in "Ultra.sh — For Work".
Branch: `build/home` (as asked: no new branch). Route: `/pricing` (`src/app/pricing/page.tsx`).

## Breakpoints

| Breakpoint | Source |
|---|---|
| Desktop (above 900px, checked at 1440) | from design |
| Tablet (601–900px, checked at 768) | derived, no design |
| Phone (600px and below, checked at 375 and 320) | derived, no design |

## Built (desktop, against Figma at 1440)

Every text in the frame was matched to the page by its content and compared by position: all within 2px,
except large display type, whose glyph box reads 2–5px off its line box (measurement, not spacing). Section
tops: hero 96 / 95, plans 821 / 820, compare 1368 / 1367, sizes 2661 / 2661, balance 3481 / 3481, CTA 4432 / 4432
(the 1px is the nav's bottom line, shared with the other inner pages).

| Section | Result |
|---|---|
| Announcement bar, nav | matching (shared; the nav's Pricing now goes to /pricing) |
| Hero: head (eyebrow, text, headline), Start on Starter / Compare plans beside the glyph band, a band of space | matching |
| Plans (black): note; Starter (lime rule), Essentials, Pro with its tiers; cream notch | matching (frame 427, tiers in 104.9px columns 12px apart) |
| Compare plans (cream): head, the six plans' table with grouped rows, note | matching (head 80, groups 57, rows 54) |
| Sandbox sizes (cream): head, billing facts, note and Read the docs, the sizes table | matching |
| Past the plan (black, under a cream notch): head, balance, running / paused / starts | matching |
| CTA, footer | matching (shared; the shorter CTA kept, as on the other pages) |

## Motion (as the other pages)

- Hero intro (`lib/effects/hero-intro.ts`): headline rises word by word, the label decodes, the text fills in.
- Live glyph field in the hero band (the heroes' field, with their hover).
- Plan prices ($0 / $20 / $100) and the balance figures ($0.0151 / $0.15 / 60 s) decode in as their row scrolls in and morph on hover (`effects/figures.ts`).
- Shared scroll reveals: headlines rise, eyebrows decode, intro texts fill in; buttons scramble on hover.

## Derived layouts

Screenshots: `build-reports/pricing/tablet-768-derived.png`, `phone-375-derived.png`, `phone-320-derived.png`
(and `desktop-1440.png`). Rules from `CLAUDE.md`.

- **Hero**: head stacks; buttons full width above the band; the band shows its artwork's busy right part.
- **Plans**: the note above; tablet: Starter and Essentials side by side, Pro across both on its side (name and price left, tiers right); phones: one column.
- **Compare plans**: tablet: the whole table fits, feature column at 30%, names and prices wrapping; phones: the table keeps readable columns and scrolls sideways, the feature column pinned.
- **Sandbox sizes**: facts and note above; the table fits on tablet, scrolls sideways on phones with the size column pinned.
- **Past the plan**: the balance across the top, then the three facts three across (tablet) or stacked (phones).

## Components

Reused: `AnnouncementBar`, `SiteNav`, `SiteFooter`, `CtaSection` + `INNER_PAGE_CTA`, `SplitHead`, `SplitHeading`,
`Eyebrow`, `ScrambleButton`, `Notch`, `GlyphField`, `BleedImage`, the CTA's artwork, `initInnerPage`, `initHeroIntro`.

New (`src/modules/pricing/`): `pricing-page.tsx`, `pricing-effects.tsx`; `components/` (hero + band, plans,
compare, sizes, balance); `data/pricing.ts`; `effects/` (hero-intro, figures); `styles/`.
Asset: `public/assets/img/pricing/check-dark.svg` (as exported).

## Decisions (made without asking; please check)

1. **Links**: "Start on Starter" (hero) → the plans; "Compare plans" → the table; the plan buttons → where the nav's "Create a sandbox" goes; "Read the docs" → where the nav's Docs goes (no sign-up or docs pages yet).
2. **Nav and footer**: "Pricing" / "Pricing/" now point at /pricing.
3. The glyph band's static fallback (no WebGL) uses the CTA's pictures; the live field covers it once running.
4. The "Starts" card keeps its 40px padding (as drawn; the other two have 24px).

## Open items

- Sign-up and docs pages for the buttons (Decision 1).
- The design's note: "Feature availability per plan to be confirmed before launch."

## Not verified

- Real Safari and a real iPhone (checked in Playwright's WebKit at 1440: no overflow, no errors).
