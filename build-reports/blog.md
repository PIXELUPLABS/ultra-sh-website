# Build report: /blog

**Status: done, with open items** (article pages, more archive pages and the RSS feed don't exist yet;
see Decisions).

Figma: Blog frame `2469:907` (1440 × 4535) in "Ultra.sh — For Work", page "Inner pages".
Branch: `build/blog`. Route: `/blog` (`src/app/blog/page.tsx`).

## Breakpoints

| Breakpoint | Source |
|---|---|
| Desktop (above 900px, checked at 1024, 1440, 1920) | from design |
| Tablet (601–900px, checked at 768) | derived, no design |
| Phone (600px and below, checked at 375 and 320) | derived, no design |

## Built (desktop, against Figma at 1440)

Measured in the page (boxes and type) against the Figma coordinates.

| Section | Result |
|---|---|
| Announcement bar, nav | matching (shared with the contact page) |
| Hero head: eyebrow, intro, "Field notes from the fastest cloud.", glyph pattern | matching (title box 413, 250, 942 × 144) |
| Featured post: details, illustration, title, summary, Read article | matching (rows, image 696 × 504, button at y 867) |
| Cream notch into the archive | matching (464 × 84 at y 976; the archive's top line runs across it, as drawn) |
| All posts head | matching (340px; title at y 1234) |
| Sidebar: search, topics, RSS feed | matching (search 44px at y 1440, topics from y 1556, RSS at y 2606) |
| Post grid: 9 cards in 3 columns | matching (cards 347 × 420 + 1px line; tags on their illustrations within 1px) |
| Pagination row | matching (Previous 114 × 30 at x 385, page 1 at x 778, Next at x 1318) |
| Get started CTA, footer | matching (shared with the contact page) |

Section heights: hero 964 / 965, archive 1742 / 1742, CTA 777 / 777.

## Derived layouts

Screenshots: `build-reports/blog/tablet-768-derived.png`, `phone-375-derived.png`, `phone-320-derived.png`
(and `desktop-1440.png`). Rules in `CLAUDE.md` ("Responsive rules"); new ones added for card grids,
filter lists, pagination and featured rows.

- **Hero head**: stacks; display type 30 / 24px; the glyph pattern stays at the top right of the headline.
- **Featured post**: eyebrow, illustration (full width, same proportions), title, summary and a full-width
  Read article, then the author / published / read-time rows.
- **All posts**: head stacks; the search goes full width; the topics become a row of chips that scrolls
  sideways; the RSS link follows. Posts: 2 columns on tablet (a lone last card lies on its side across both
  columns), 1 on phones.
- **Pagination**: on tablet one row with 44px targets; on phones the page numbers get their own row, with
  Previous and Next under them.

## Components

Reused: `AnnouncementBar`, `SiteNav` (inner variant), `SiteFooter`, `CtaSection` (inner-page settings),
`Eyebrow`, `SplitHeading`, `ScrambleButton`, `Notch` (the same cream notch as the home page's problem
section, `notch-problem.svg`).

Moved to shared (both inner pages use them now; the contact page measured identical before and after):

- `SplitHead` → `src/components/sections/split-head.tsx` (with a `light` variant for cream sections), its
  styles → `src/styles/components/split-head.css` (`split-head`, `split-display`, `inner-section`,
  `inner-page`), its small-screen rules → `src/styles/responsive.css`.
- The inner pages' CTA settings → `src/components/sections/cta/inner-page-cta.tsx`.
- Their start-up (scale, smooth scroll, nav, hover scrambles, glyph fields) → `src/lib/effects/init-inner-page.ts`.

New (`src/modules/blog/`): `blog-page.tsx`, `blog-effects.tsx`; `components/hero/` (blog-hero-section,
hero-art, featured-post), `components/archive/` (archive-section, archive-sidebar, post-card,
archive-pagination); `data/` (blog-copy, featured, posts); `lib/filter-posts.ts`;
`effects/` (init-blog-page, archive/archive-filter); `styles/`.

Assets (`public/assets/img/blog/` and icons): the nine card illustrations (SVG, as exported), the
featured illustration (2× WebP at quality 92, visually identical; the 1× export lossless for 1× screens),
the hero pattern (lossless WebP, flipped as drawn), `icon-search`, `icon-rss`, `icon-arrow-left-muted`,
`icon-arrow-right-dark`, `icon-arrow-up-right-dark`.

## Decisions (made without asking; please check)

1. **No article pages exist**, so "Read article" and the post cards don't link anywhere yet. The cards are
   not links, and the button is marked unavailable (`aria-disabled`). Linking them is a one-line change
   per post once the articles exist.
2. **Only page 1 of the archive exists.** The pagination is shown as drawn (1 of 8) with the other pages
   and Next marked unavailable. The RSS feed is shown but marked unavailable too.
3. **Search and topics work** on the nine posts shown. The design doesn't say which topic each post is in,
   so I assigned them (Benchmarks: cold starts; Product: fork, snapshots; Engineering: pause and resume,
   DDoS; Company: Singapore, pricing; Guides: coding agent; Changelog: September). The counts beside the
   topics are the design's (the whole archive's), so they don't match what a filter shows here.
   With nothing matching, a line says so ("No posts match. Try another word or topic.", my copy).
4. **Colours**: the design's light greys on cream (dates, topic counts, the "Topics" label) are kept;
   Lighthouse flags them for contrast (accessibility 97), as with the home page's greys.
5. Footer: "Talk to us" goes to the contact page; "Blog/" in the inner pages' footer now goes to /blog.
6. The page shows at once, like the contact page (no intro to wait for).
7. Lighthouse (production build, /blog): mobile 98 performance, 97 accessibility (colours, above), 100 best
   practices and SEO; desktop 100 / 97 / 100 / 100. The featured illustration is fetched first.

## Fixed along the way (shared)

- `ScrambleButton` rendered as a `<button>` showed the browser's grey background ("Read article" here, and
  "Start again" on the contact form). `.btn` is now transparent; links were already, so the home page is
  unchanged.

## Open items

- Article pages, archive pages 2–8 and an RSS feed (Decisions 1–2).
- Topic assignments for the nine posts (Decision 3).
- Motion: none specified. Built: hover states (topics, search, buttons). Not built: headline reveals.

## Not verified

- Real Safari and a real iPhone (checked in Playwright's WebKit, which matched Chromium).

## Noticed, not touched

- The home footer's "Contact/" and "Blog/" links still point within the home page.
