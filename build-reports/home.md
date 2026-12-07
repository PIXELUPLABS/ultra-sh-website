# Build report: / (home, redesigned)

**Status: done, with open items** (some links and the Windows install command need your input; see
Decisions).

Figma: "LP V1" frame `2446:6861` (1440 × 11215) in "Ultra.sh — For Work".
Branch: `build/home`. Route: `/` (`src/app/page.tsx`). The previous home page is replaced.

## Breakpoints

| Breakpoint | Source |
|---|---|
| Desktop (above 900px, checked at 901, 1024, 1440, 1920) | from design |
| Tablet (601–900px, checked at 601, 768, 900) | derived, no design |
| Phone (600px and below, checked at 600, 375 and 320) | derived, no design |

## Built (desktop, against Figma at 1440)

Every section's height matches Figma: hero 1285, performance 1000, the difference 2078, features 1361,
compare prices 1119, pricing 1680, why 864, CTA 777. Text and blocks were measured against their Figma
coordinates and are within 1–2px (the headlines' boxes within a pixel).

| Section | Result |
|---|---|
| Announcement bar, nav (Pricing, Compare, Docs ↗, Sign in, Create a sandbox) | matching (shared) |
| Hero: headline, install box (tabs, command, Copy), buttons, intro, live glyph field, trust line, status, proof strip, lime strip, rules and nodes | matching |
| Performance: head, caption and legend, the ranked chart on black | matching (bars roll out to 504 / 392 / 345 / 309 / 279 / 243 / 214 / 178px; Figma 503.5 / 393 / 346 / 310 / 280 / 244 / 215 / 179) |
| The difference: head, three rows (number, illustration, point + Learn more) | matching |
| Features (cream): head, 3 × 2 grid, three "Coming" items, note | matching |
| Compare prices (cream): head, $0.0151 lead, the nine-provider table, notes | matching |
| Pricing (black, cream notches): sizes table, plans (Pro with its tiers), billing list, example | matching |
| Why Ultra.sh (cream): head, network lead, three figures (the lime glow card) | matching |
| Get started CTA, footer | matching (shared) |

## Derived layouts

Screenshots: `build-reports/home/tablet-768-derived.png`, `phone-375-derived.png`, `phone-320-derived.png`
(and `desktop-1440.png`). Rules in `CLAUDE.md` ("Responsive rules"); three added (hero with a glyph field,
illustration rows, plan cards).

- **Hero**: headline (display size), install box, buttons (side by side on tablet, stacked full width on
  phones), intro; then the glyph field as a full-width row; then the trust line and status; then the three
  proofs (three across on tablet, stacked on phones). The lime strip and glow are dropped (decorative).
- **Performance**: head stacks; caption and legend above the chart; the chart uses the shared small-screen
  chart rules (narrower rows on tablet, the bar under the name on phones).
- **The difference**: each row stacks: number, illustration full width at its proportions, then the point
  and a full-width Learn more.
- **Features**: the empty lead column goes; two cards to a row on tablet, one on phones; the three "Coming"
  items three across on tablet, stacked on phones.
- **Compare prices**: lead above the table; on tablet the table fits (provider names wrap); on phones it
  scrolls sideways inside its panel with the provider column pinned.
- **Pricing**: row titles above their content; sizes table fits on tablet and scrolls on phones (vCPU pinned);
  Starter and Essentials side by side and Pro across both on tablet (price left, tiers right), one column on
  phones; the example card below the billing list.
- **Why Ultra.sh**: the network lead above (text left, icon right); three figures across on tablet,
  stacked on phones.

## Components

Reused: `AnnouncementBar`, `SiteNav` (inner), `SiteFooter`, `CtaSection` + `INNER_PAGE_CTA`, `SplitHead`,
`Eyebrow`, `SplitHeading`, `ScrambleButton`, `Notch`, `GlyphField`, `BleedImage`, `GridLine`/`GridNode`,
`BenchmarkRow` (from the compare build), `initInnerPage`. Motion kept from the previous home page: the live
glyph field, the chart's roll-out (its effect, now counting only numeric scores) and the headlines rising
word by word.

New (`src/modules/home/`): `home-page.tsx`, `home-effects.tsx`; `components/` (hero + install-box,
performance, difference, features, prices, pricing, why); `data/` (one file per section); `effects/`
(install-box, performance-chart, headline-reveals); `styles/`.

Shared changes (the other four pages measured pixel-identical before and after at 1440 and 375, and
against the live site at 768):

- `BenchmarkRow`: optional `unit` (the home chart shows ranks).
- `lib/glyph-field`: on touch screens a field near the top starts on the first
  scroll or touch instead of during load (Lighthouse mobile 91 → 98).
- The previous home page's styles held rules for shared pieces; moved unchanged to
  `src/styles/shared-small-screens.css` (CTA, chart rows, sliders) and `src/styles/components/glyph-field.css`.
- Links that pointed at the old calculator (`/#calculator`) now go to the new pricing section (`/#pricing`):
  the nav's Pricing, Sign in and Create a sandbox, the footer's Pricing/, the CTA button, the company
  page's Deploy here.

Removed: the previous home page (its components, data, effects, lib and styles) and its 170 artwork files
(`gpu/`, `art5/`, the partner logos, wordmark, problem illustrations…), all unused now (in git history).

Assets (`public/assets/img/home/`): the three difference illustrations (SVG, as exported), the hero
pattern (lossless WebP, 2× and an 800px copy for phones), the dark fans, the node icons, the stack icon,
the why card's glow (SVG).

## Decisions (made without asking; please check)

1. **Nav**: the design's nav (Pricing, Compare, Docs ↗, Sign in, Create a sandbox), as on the other pages.
   The previous home nav's links to Company, Blog and Contact are gone with it (Blog and Contact are still
   in the footer; Company isn't linked from the home page now). Say if you want them back in the nav.
2. **Install tabs**: Linux, macOS and Windows switch, but the design gives one command (macOS), so all three
   show `curl -fsSL https://ultra.sh/install | sh`. A Windows command is needed. Copy shows "Copied" for a
   moment (my word).
3. **Links with no page yet**: Create a sandbox and Sign in → the pricing section; Compare prices → the price
   table; the three Learn more buttons → the chart, the contact page's map, the company page.
4. **Chart**: the design names the other providers "Provider A–G" and shows ranks, not scores; built as drawn.
5. The headline indents follow the design except the performance headline (2.6em, not 2.7em): the browser
   sets Bounded about 1% wider than Figma, and at 2.7em its first line wrapped one word early.
6. **Colours**: the design's greys on black (inactive tabs, the chart caption) are kept; Lighthouse flags
   them (accessibility 97), as on the other pages.
7. Page metadata: title "Ultra.sh — Give every agent the fastest computer", description from the hero intro.
8. Lighthouse (production build, /): mobile 98 / 97 / 100 / 100, desktop 100 / 97 / 100 / 100.

## Open items

- A Windows install command (Decision 2); sign-up / dashboard pages for the calls to action (Decision 3).
- The first "Why" card breaks its text one word differently from Figma (the line fits by 0.2px here).

## Not verified

- Real Safari and a real iPhone (checked in Playwright's WebKit, which matched Chromium).
- Copy to clipboard on an insecure (http) origin falls back to selecting the command; checked over localhost only.

## Noticed, not touched

- `NAV_LINKS` and `FOOTER_COLUMNS` in `src/config/site.ts` (the old home page's section links) and a few
  helpers only the old home page used (`lib/dom/page-reveal.ts`, `lib/dom/tasks.ts`, the intro parts of
  `lib/motion/scramble.ts`) are unused now.
