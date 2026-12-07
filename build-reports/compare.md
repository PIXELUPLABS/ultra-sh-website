# Build report: /compare

**Status: done, with open items** (Ultra's benchmark figure is a placeholder in the design, and the provider
comparison pages don't exist yet; see Decisions).

Figma: Compare frame `2497:1130` (1440 × 6913) in "Ultra.sh — For Work", page "Inner pages".
Branch: `build/compare`. Route: `/compare` (`src/app/compare/page.tsx`).

## Breakpoints

| Breakpoint | Source |
|---|---|
| Desktop (above 900px, checked at 901, 1024, 1440, 1920) | from design |
| Tablet (601–900px, checked at 601, 768, 900) | derived, no design |
| Phone (600px and below, checked at 600, 375 and 320) | derived, no design |

## Built (desktop, against Figma at 1440)

Every block was measured in the page against its Figma coordinates; text boxes are within 1.5px. Section
heights: hero 1040 / 1041, CPU 1000 / 1000, calculator 1313 / 1313, capabilities 961 / 962, providers
770 / 769, CTA 777 / 777. The hero is a pixel shorter because, as on the company page, the nav's bottom line
is the head's top edge.

| Section | Result |
|---|---|
| Announcement bar, nav | matching (shared) |
| Hero head: "Ultra Compared to other Sandbox" | matching (title box 413, 250, 942 × 144) |
| Glyph band: the CTA artwork in a 1229 × 1072 frame, fade, glow, the lead column's line | matching |
| Figures: #1 / 11× / 5 | matching (labels at y 813, figures at 885, text at 949) |
| CPU performance: head, lead (lines, note, Learn more), 8-row chart | matching (names at x 488, values at 1284 / 1286, track 596px, fills and fans as drawn) |
| Calculator: included list, 4 sliders, provider costs card | matching (slider labels at y 2524 / 2646 / 2889; costs at x 1251–1264) |
| Calculator: plan table, annual saving | matching (rows within 1.3px; "$1,920" at 972, 3137) |
| Capabilities (black, cream notches top and bottom): head, 7 × 6 table, note | matching (Ultra column 373–581, price at x 443) |
| One by one (cream): head, lead, 3 × 3 provider grid | matching (cards at x 385 / 732 / 1080) |
| Get started CTA, footer | matching (shared) |

## Derived layouts

Screenshots: `build-reports/compare/tablet-768-derived.png`, `phone-375-derived.png`, `phone-320-derived.png`
(and `desktop-1440.png`). Rules in `CLAUDE.md` ("Responsive rules"); one added for wide comparison tables.

- **Hero**: head stacks; the glyph band shows the artwork's busy right half, faded in from the left (the lead
  column's line goes). The figures' empty lead column (spacing) goes; three across on tablet, one under
  another on phones.
- **CPU performance**: the lead (lines, note, full-width Learn more) above the chart. The chart uses the
  home page's small-screen rules unchanged: rows narrower on tablet; on phones name and score on one line,
  the bar full width under them.
- **Calculator**: the included list above; the sliders full width, then the provider costs card full width
  (cards beside a visual go below it); the plan table, then the saving card.
- **Capabilities**: tablet: the whole table fits (feature column 30%, its text wrapping). Phones: the table
  keeps readable columns and scrolls sideways inside its frame, with the feature column pinned.
- **One by one**: lead above; two cards to a row on tablet (the ninth across both), one on phones.

## Components

Reused: `AnnouncementBar`, `SiteNav` (inner), `SiteFooter`, `CtaSection` + `INNER_PAGE_CTA`, `SplitHead`
(dark and light), `Eyebrow`, `SplitHeading`, `ScrambleButton`, `Notch` (`notch-problem.svg`), `BleedImage`,
the CTA's artwork (images, overlay) for the band, the home page's fans and playhead, `initInnerPage`.

Moved to shared (the home page uses them too; its screenshots are pixel-identical to `main` at 1440, 768
and 390, reduced motion):

- the chart row: `modules/home/components/performance/performance-row.tsx` →
  `src/components/sections/benchmark-row.tsx`, its styles → `src/styles/components/benchmark-row.css`;
- the calculator slider: markup → `src/components/ui/stepped-slider.tsx` (the home slider is now a thin
  wrapper), behaviour `modules/home/effects/calculator/calculator-slider.ts` → `src/lib/effects/stepped-slider.ts`,
  styles → `src/styles/components/slider.css`.

Added, additively: `ScrambleButton` `srContext` (screen-reader words after the label).

New (`src/modules/compare/`): `compare-page.tsx`, `compare-effects.tsx`; `components/hero/` (compare-hero-
section, hero-band), `components/performance/`, `components/calculator/` (calculator-section, provider-costs,
plan-table, fleet-saving), `components/capabilities/`, `components/providers/`; `data/` (hero, performance,
calculator, capabilities, providers); `lib/fleet-model.ts`; `effects/fleet-calculator.ts`; `styles/`.

Assets (`public/assets/img/compare/`): `check-lime.svg`, `check-white.svg`, `dash.svg`, `info.svg`,
`band-glow.svg` (as exported).

## Decisions (made without asking; please check)

1. **Ultra's benchmark score** is "XX.XX/s" in the design; kept as drawn, with the bar at the design's
   length. Set it in `src/modules/compare/data/performance.ts`.
2. **The calculator's maths.** The design shows one state (40 × large = $1,920/mo, boat $2,080, E2B
   $19,360, Modal $27,840, Vercel Sandbox $39,840, saving $1,920 a year vs boat). I worked back a month per
   2 vCPU · 4 GB for each provider (boat $13, E2B $121, Modal $174, Vercel Sandbox $249) so every slider
   position prices the fleet the same way; the saving is against the cheapest other provider. Rates are in
   `data/calculator.ts`.
3. **Ops time and engineer cost** sliders work and show their values, but (as in the design's figures) are
   not added to either side's cost. Say if engineering time should count against the other providers.
4. **Slider marks and playhead** sit at their values (the design spaces the marks evenly and places the
   playheads loosely, so a few are a few pixels off the drawing). The fill is the design's grey, not the
   home calculator's lime.
5. **Links with no page yet**: the nine "Ultra vs …" cards aren't links (no comparison pages exist);
   "Learn more" goes to the home page's CPU chart; "Open a ticket" is text, as drawn.
6. **Navigation**: the inner pages' nav "Compare" now goes to /compare (it pointed at the home chart). The
   home page's nav has no Compare link yet; not added (the notes didn't ask).
7. The hero band's two pictures are stretched to their boxes as drawn, so they are backgrounds (preloaded)
   rather than `<img>`s, which Lighthouse flags when stretched.
8. **Colours**: the design's grey chart names and scores on the chart's cream are kept; Lighthouse flags
   them (accessibility 97), as with the other pages' greys.
9. Lighthouse (production build, /compare): mobile 99 / 97 / 100 / 100, desktop 100 / 97 / 100 / 100.

## Open items

- Ultra's benchmark figure (Decision 1); the dated note under the table still reads "checked [date]", as in
  the design.
- Comparison pages for the nine providers (Decision 5).
- Motion: none specified. Built: hover and drag states (buttons, sliders, plan rows), the Ultra fan's spin
  from the home chart. Not built: the home chart's roll-out animation on scroll.

## Not verified

- Real Safari and a real iPhone (checked in Playwright's WebKit, which matched Chromium).

## Noticed, not touched

- The home page's nav has no Compare link, and the home footer columns differ from the inner pages'.
