# Build report: /company

**Status: done, with open items** (team photos and LinkedIn links are not in the design; see Decisions).

Figma: Company frame `2481:1066` (1440 × 7602) in "Ultra.sh — For Work", page "Inner pages".
Branch: `build/company`. Route: `/company` (`src/app/company/page.tsx`).

## Breakpoints

| Breakpoint | Source |
|---|---|
| Desktop (above 900px, checked at 1024, 1440, 1920) | from design |
| Tablet (601–900px, checked at 768) | derived, no design |
| Phone (600px and below, checked at 375 and 320) | derived, no design |

## Built (desktop, against Figma at 1440)

Every block measured in the page against its Figma coordinates; all within about a pixel. Section tops:
hero 96, team 927, values 3427, locations 4891, CTA 5869 (Figma: the same).

| Section | Result |
|---|---|
| Announcement bar, nav | matching (shared) |
| Hero head: "High-performance servers at lesser price" | matching (title box 413, 250, 942 × 144) |
| Glyph band: artwork, fade, trust line, layers mark | matching (band 372px; trust line at y 658; art at 173, 159) |
| Team (cream): head, note + See open roles, the 4 × 3 grid with its empty cells | matching (cells 347 × 518 + line; photo 322 × 405 at 732, 1279) |
| Values (black, cream notches top and bottom): head with the glyph pattern rising above it, three promises, the network row | matching (cards from y 3851, network row 4371, illustration 347 × 399) |
| Locations (cream): head, note + Compare locations, three region cards with their maps | matching (maps 322 × 220; Dallas marker at 502, 5349) |
| Get started CTA, footer | matching (shared) |

## Derived layouts

Screenshots: `build-reports/company/tablet-768-derived.png`, `phone-375-derived.png`, `phone-320-derived.png`
(and `desktop-1440.png`). Rules in `CLAUDE.md` ("Responsive rules"); one added for people grids.

- **Hero**: head stacks; the glyph band keeps the artwork, the trust line at its bottom left.
- **Team**: the note and button above the grid; the grid's empty cells (spacing) go; people two to a row on
  tablet and phone; on tablet the seventh card lies on its side across both columns.
- **Values**: head stacks, the glyph pattern stays inside the headline row; "Included on every plan" above
  the cards; two cards and the third across both (on its side) on tablet, one column on phones; the network
  row: label and cities above, copy beside the illustration on tablet, stacked on phones.
- **Locations**: the note and button above; two regions and Asia across both on tablet (map left, cities
  right), one column on phones.

## Components

Reused: `AnnouncementBar`, `SiteNav` (inner), `SiteFooter`, `CtaSection` + `INNER_PAGE_CTA`, `SplitHead`
(dark and light), `Eyebrow`, `SplitHeading`, `ScrambleButton`, `Notch` (`notch-problem.svg`, top and
bottom), `CtaOverlays` and the CTA's artwork (the band is that artwork at 1.34×: same images, overlay
and glow), `initInnerPage`.

New shared: `src/components/sections/pattern-art.tsx` (the glyph pattern behind a headline, from the blog
hero; the blog now uses it and is pixel-identical), the `black` button variant (black fill, white outline,
for buttons on cream).

New (`src/modules/company/`): `company-page.tsx`, `company-effects.tsx`; `components/hero/` (company-hero-
section, glyph-band), `components/team/` (team-section, team-card), `components/values/` (values-section,
value-card), `components/regions/` (regions-section, region-card, region-map); `data/` (hero, team,
values, regions); `styles/`.

Assets: `company/piyush-singhal.webp` (the design's photo, cropped as shown, 2×), `company/network.webp`
(lossless), the three value illustrations and the region map (SVG, as exported), `icon-linkedin.svg`,
`icon-arrow-up-right-white.svg`.

## Decisions (made without asking; please check)

1. **Team photos**: only Piyush Singhal has a photo in the design; the other six show the design's plain
   placeholder. Add a photo by setting `photo` for that person in `src/modules/company/data/team.ts`.
2. **LinkedIn**: no profile links are in the design, so the LinkedIn marks are shown but aren't links.
3. **Links with no page yet**: See open roles → email (subject "Open roles"); View network status → home
   (as "View status" on the contact page); Compare locations → the contact page's map; Deploy here → the
   home calculator.
4. The hero band and values pattern are the static artwork from the design (the CTA keeps its live field).
5. **Phones, team**: two people to a row (one column made seven tall, mostly grey cards run over 3,000px);
   rule added to `CLAUDE.md`.
6. **Colours**: the design's light grey on cream (the city codes) is kept; Lighthouse flags it (accessibility
   96), as with the other pages' greys.
7. Lighthouse (production build, /company): mobile 99 / 96 / 100 / 100, desktop 100 / 96 / 100 / 100.

## Open items

- Photos for six people and their LinkedIn links (Decisions 1–2).
- Careers and status pages (Decision 3).
- Motion: none specified; hover states only (buttons, Deploy here).

## Not verified

- Real Safari and a real iPhone (checked in Playwright's WebKit, which matched Chromium).

## Noticed, not touched

- Below 900px, the shared section padding overrides a section's own top padding unless the section restates
  it in its small-screen rules (done here for the values section).
