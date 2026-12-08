# Build report: /compare/e2b (Ultra vs E2B)

**Status: done, with open items** (the Ultra benchmark figure is a placeholder in the design; see Open items).

Figma: "Compare - Ultra vs E2B" frame `2503:1140` (1440 × 8937) in "Ultra.sh — For Work".
Branch: `build/home`. Route: `/compare/e2b` (`src/app/compare/e2b/page.tsx`).

## Breakpoints

| Breakpoint | Source |
|---|---|
| Desktop (above 900px, checked at 1024, 1440, 1920) | from design |
| Tablet (601–900px, checked at 768) | derived, no design |
| Phone (600px and below, checked at 375 and 320) | derived, no design |

## Built (desktop, against Figma at 1440)

Every text in the frame matched to the page by content and compared by position: within 2px, except the
display headlines and the 52px figures, whose glyph boxes read a few px off their line boxes (measurement,
not spacing), and the third at-a-glance column (Decision 2). Section heights, built / Figma: hero 667 / 667,
stands out 724 / 724, companies 1095 / 1095, key features 964 / 964, performance 904 / 904, scenarios
803 / 802, our take 967 / 967, questions 1040 / 1040.

| Section | Result |
|---|---|
| Hero: Compare / E2B, "Ultra vs E2B." over the glyph pattern, at a glance (three columns, Ultra over E2B) | matching |
| Where Ultra stands out (cream): head, three reasons | matching |
| The companies (black, cream notches): head, the two profiles | matching |
| Key features (cream): the nine-row table, the Ultra column tinted | matching |
| Performance (black): head under the pattern, runs per second with bars | matching |
| Pricing: four scenarios' monthly bills | matching (1px taller) |
| Our take: Use Ultra when / Use E2B when | matching |
| Questions (cream): four questions (first open), more comparisons | matching |
| CTA, footer | shared |

## Motion (as the other pages)

- Hero intro: the headline rises word by word, the eyebrow and column labels decode, the note fills in, the six values decode in.
- Live glyph fields: the hero (the contact hero's pattern and hover), above the performance head and in the scenarios head (the blog/company pattern).
- Figures decode in as their row scrolls in and morph again on hover: at-a-glance values, runs per second, monthly bills.
- The benchmark bars roll out from the left.
- Shared scroll reveals: headlines rise, eyebrows and mono labels decode, intro texts fill in.
- Hovers: node icons turn a quarter (glance columns, runs, the three reasons); the three reasons get the glyph glow; table rows tint; the "more comparisons" arrows turn; the FAQ's plus turns into a minus as its answer slides open.

## Derived layouts

Screenshots in `build-reports/compare-e2b/`. Rules from `CLAUDE.md`.

- Heads and every lead column stack (lead first).
- Tablet: the at-a-glance columns, the three reasons, the two profiles, the runs and the two lists stay side by side.
- Tables fit with the first column at 30%. On phones the feature table scrolls sideways with its first column pinned.
- Phones: everything in one column.
- Questions: the number stays as a narrow column beside each question.
- More comparisons: two per row on tablet, one on phones.

## Components

- **Reused:** `SplitHead`, `SplitHeading`, `Eyebrow`, `Notch`, `PatternArt` (live), the contact `HeroArt`, `CtaSection` + `INNER_PAGE_CTA`, `initInnerPage`, `initHeroIntro`, `initGlyphHover`.
- **New** (`src/modules/compare-e2b/`): the page, its effects, `components/` (8 sections + `faq-list.tsx`), `data/e2b.ts`, `effects/` (hero-intro, figures, run-bars), `styles/`.

## Decisions (made without asking; please check)

1. **Hero pattern**: the contact hero's art and live field, placed where the frame puts its pattern.
2. **"Fork a sandbox" column**: the design has the old lime square there. I used the node icon, as the other two columns have it and as you asked on /compare, so its values sit 9px lower than drawn.
3. **FAQ**: an accordion. The first question is open, as drawn, and several can be open at once. The closed answers come from the frame's hidden layers.
4. **More comparisons**: not links (no pages yet), as on /compare.
5. **/compare**: the "Ultra vs E2B" provider card now links to this page (the whole card).
6. **E2B checkmarks**: the existing white check at 70% stands in for the design's grey one.

## Open items

- The Ultra benchmark result is "XX.XX" / "Rank [n] of 15" in the design; built as drawn, so it needs the real run.

## Not verified

- Real Safari and a real iPhone (checked in Playwright WebKit at 1440: no overflow, no errors).
