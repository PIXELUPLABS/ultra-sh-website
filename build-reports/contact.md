# Build report: /contact

**Status: done, with open items** (the copy and links listed under Decisions need your confirmation).

Figma: Contact frame `2442:4693` (1440 × 3825) in "Ultra.sh — For Work", page "Inner pages".
Branch: `build/contact`. Route: `/contact` (`src/app/contact/page.tsx`).

## Breakpoints

| Breakpoint | Source |
|---|---|
| Desktop (above 900px, checked at 1024, 1440, 1920) | from design |
| Tablet (601–900px, checked at 768) | derived, no design |
| Phone (600px and below, checked at 375 and 320) | derived, no design |

## Built (desktop, against Figma at 1440)

Every section was measured in the page (element boxes and type) against the Figma coordinates.

| Section | Result |
|---|---|
| Announcement bar | matching (dot at x 507, text at 525, 40px tall) |
| Nav (Pricing, Compare, Docs ↗, Sign in, Create a sandbox) | matching (cells 125 / 124 / 115 / 124 / 224px wide, 54px tall) |
| Hero head: eyebrow, "Talk to a person, not a bot.", glyph art | matching (title box 405, 250, 950 × 144 as in Figma) |
| Hero body: aside + step 1 of the form | matching (every field, label, bar and the Next button within 1px) |
| Form states (frame `2435:774`): step 2 Profile and plans, step 3 Your message, Sent, Submission error | matching (panels 571 / 619 / 460 / 460 tall; heads, fields, chips, helper, consent, notes and buttons within 1px) |
| Where we are: head | matching |
| Map stage: map, markers, crosshair readout, zoom, pager, Dallas card | matching (markers and labels within 0.2px) |
| Get started CTA | matching layout and copy; the background is the live glyph field, as on the home page (Figma shows its static fallback) |
| Footer (Strongest foundation, Talk to us, Pricing/ … Contact/) | matching |

Page height is 3769px against Figma's 3825: the footer is one window tall (900px at 1440 × 900), as on
the home page, where Figma draws it 956px tall.

## Derived layouts

Screenshots: `build-reports/contact/tablet-768-derived.png`, `phone-375-derived.png`, `phone-320-derived.png`
(and `desktop-1440.png`). The rules used are written in `CLAUDE.md` under "Responsive rules".

- **Announcement bar**: wraps onto two centred lines on phones.
- **Nav**: logo, then the links and "Sign in" in one row that scrolls sideways, and the lime "Create a
  sandbox" pinned at the right (the home nav's pattern).
- **Hero head**: stacks (eyebrow, then the headline); display type 30px on tablet, 24px on phones; the glyph
  art keeps the top right of the headline row at up to 85% of its width.
- **Form**: two columns on tablet, one on phones; on phones the button row stacks (Next step full width,
  then Back and "* Required"). The "Already running sandboxes?" aside moves below the form (it sits at the
  bottom of its column on desktop).
- **Where we are**: head stacks; the map gets its own row, cropped to the dots (1090 × 520 map units),
  then the pager (right-aligned on tablet, full width on phones), then the card, full width. On phones
  only the selected city is named on the map (the five sit a few px apart there), the latitude readout
  is hidden, and the zoom buttons move to the top right, clear of the US cities.
- **CTA and footer**: the home page's rules.

## Components

Reused: `Eyebrow`, `SplitHeading`, `ScrambleButton`, `GlyphField`, `BleedImage`, `SiteNav`, `SiteFooter`,
`NavLink`, `FooterLink`, and the shared motion helpers (smooth scroll, hover scramble, glyph fields).

Changed, additively (the home page renders exactly as before; checked against the original site with the
DOM / box / style comparison: desktop 0 box and 0 style differences, 0.00% of pixels, as before this page):

- `SiteNav`: optional `links`, `actions` (Sign in + lime call to action) and `logoHref`; external links get
  the ↗ arrow (`nav-link.tsx`).
- `SiteFooter`: optional `cta` and `columns`.
- `CtaSection`: moved from `modules/home` to `src/components/sections/cta/` (two pages use it now), with
  props for its copy, a `wide` layout and its fallback art; `cta.css` moved to `src/styles/sections/`.
- `Eyebrow`: `plain` (sentence case). `SplitHeading`: `id`. `ScrambleButton`: `lime` variant.
- The layout no longer renders the nav and footer; each page does (their links differ).

New:

- `src/components/layout/announcement-bar.tsx`
- `src/lib/utils/route.ts`, `base-path.ts` (page links with the GitHub Pages base path)
- `src/modules/contact/`: `contact-page.tsx`, `contact-effects.tsx`; `components/` (split-head, hero/*,
  form/*, locations/*); `data/` (contact-form, cities, cta); `lib/contact-message.ts`; `effects/`
  (init-contact-page, form/contact-form, locations/locations); `styles/`.
- Assets: `contact-hero-pattern.webp`, `contact-world-map.svg`, `cta-bg-contact.webp` (lossless, pixel
  identical to the Figma exports), `icon-add.svg`, `icon-subtract.svg`, `icon-arrow-right.svg`,
  `icon-arrow-left-double.svg`, `icon-arrow-up-right.svg`. The logo, brackets, notches, CTA overlay and
  glow, footer logo and one CTA image are the project's existing files (same drawings).

## Decisions (made without asking; please check)

1. **Form steps 2–3 and the outcomes** follow the "State" frames (`2435:774`) word for word; step 1 is unchanged.
   Not drawn, so chosen here: the Profile select's options (Solo developer, Startup, Company or enterprise,
   Agency or consultancy, Research or education); no plan ticked at first (the design shows Starter ticked,
   which reads as the selected state); the error lines ("Select your profile", "Select at least one plan",
   "Accept the terms to send your message"); a ticked consent box filled lime like a ticked chip; Terms of
   Service and Privacy Policy underlined but not links (no such pages yet); no resize grip on the message box.
   The new panels' titles use the frames' 1.2 line height and −0.96px tracking (step 1's frame has 1.1).
2. **Sending.** With `NEXT_PUBLIC_CONTACT_ENDPOINT` set at build time (a form service's URL), Send message
   posts the answers there as JSON: Sent on success, Submission error otherwise (Back returns to the message
   with everything kept, Try again resends). Without it (as now: the site is static, on GitHub Pages) Send
   opens the visitor's email app with the message to hello@ultra.sh filled in and shows Sent, so Submission
   error can't happen until an endpoint is set.
3. **Cities other than Dallas.** The design has only Dallas's card. The others follow it: region from the
   Company page (USA, Europe, Asia), real coordinates, codes L/002–L/005 in the Company page's order, and
   lines in the same pattern ("Amsterdam is our city in Europe."). See `src/modules/contact/data/cities.ts`.
4. **Links with no page yet**: Pricing → home calculator, Compare → home performance, Docs ↗ → home Why
   Ultra, Sign in and Create a sandbox → home calculator, Learn more → home, View status → home, Open a
   ticket → email. All in `src/config/site.ts` / the contact data files, to change in one place.
5. **The page shows at once.** Every page starts hidden until its fonts load (for the home page's intro);
   the contact page has no intro, and hidden-then-shown it never registered a first contentful paint in
   Chrome, so it is visible from the first paint.
6. The field focus state (lime border and caret, as drawn on "Full name") appears on focus, not on load.
7. Zoom-out is dimmed while the map is at its widest (it can't zoom out further); Figma shows both enabled.
8. The CTA eyebrow "Get started" is in sentence case, as in the design (the other eyebrows are capitals).
9. Footer: "Talk to us" scrolls to the form; "Regions/" links to this page's map.
10. Lighthouse (production build, /contact): mobile 98 performance, 100 accessibility, best practices and
    SEO; desktop 100 in all four. "Learn more" carries screen-reader-only words ("about Ultra.sh
    sandboxes"), and the hero art is fetched at high priority.

## Open items

- The Profile options, the form's endpoint, Terms and Privacy pages; the four city cards and the placeholder
  links (Decisions 1–4).
- Motion: none is specified for this page. Built: hover states (lime wipes and scrambles, marker and arrow
  nudges), the map zoom and city transitions. Not built: headline word reveals or scroll animations like
  the home page's.
- The hero's glyph pattern is the static image from the design; the home hero uses a live glyph field
  there, which could be used here too.

## Not verified

- Real Safari and a real iPhone (checked in Playwright's WebKit, which matched Chromium).
- An email actually sent from the mailto link (the link and its contents were checked).

## Noticed, not touched

- The home footer's "Contact/" link still points at the home CTA (`#get-started`); it could point to
  `/contact` now.
- The home CTA's static fallback art stretches below 900px (only seen without WebGL2); the contact page's
  CTA has the fix (`object-fit: cover`), the home one was left as it was.
