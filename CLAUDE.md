@AGENTS.md

See README.md for the structure and conventions.

## Responsive rules

The Figma file has desktop frames only (1440). Smaller layouts are derived from them, the same way on
every page (worked out on the home page and the contact page):

- **Breakpoints**: desktop above 900px (the whole layout scales with the window: 1rem = width / 144);
  tablet 601–900px; phone 600px and below. Below 900px `html` is `clamp(8.5px, 2.5641vw, 11px)`.
- **Split rows** (a narrow lead column beside a wide one): stack, lead first; the lead loses its right
  border, the wide column keeps the left one.
- **Display headings** (Bounded, uppercase): 3rem on tablet, 2.4rem on phones, letter-spacing −0.1rem /
  −0.08rem; the leading indent stays.
- **Section gutters**: 2.4rem on desktop, 1.6rem below 900px.
- **Buttons**: full width below 900px, except a button sharing a row with other content on tablet keeps its
  design width; full width on phones.
- **Nav**: on tablet the links scroll sideways beside the logo (no scrollbar), the lime call to action pinned
  at the right and "Sign in" scrolling with the links. On phones (600px and below) the bar is black at the top
  of the page and clear once it scrolls; the logo sits beside an outlined, frosted "Sign in | menu" box, and the
  menu button opens a cream sheet inset from the screen's edges: the pages in large display rows (the current
  one dimmed), then Docs and Careers beside Sign in and the lime call to action (components/layout/nav-menu.tsx,
  styles/layout/nav-menu.css).
- **Forms**: two columns of fields on tablet, one on phones; the button row stacks on phones (button first).
- **Asides pinned to the bottom of a desktop column** move below the main content when stacked.
- **Maps and wide illustrations**: their own full-width row, cropped to the content; labels that would
  collide on a phone are reduced to the selected one; controls move clear of the content.
- **Cards beside a visual**: below it, full width.
- **Card grids**: 3 columns on desktop, 2 on tablet, 1 on phones. A card left alone on the last tablet row
  spans both columns and lies on its side (picture left, text right). Column and row hairlines follow the
  visible cards (filtered-out ones are moved to the end of the grid).
- **People grids** (portrait cards): 2 columns on phones as well; empty spacer cells are dropped below 900px.
- **Filter lists** (a sidebar of topics): a row of chips that scrolls sideways, above the grid.
- **Pagination**: page numbers on their own row on phones, Previous and Next under them, half width each.
- **A featured row** (details | picture | copy): eyebrow, picture, copy and button, then the details.
- **Wide comparison tables** (a feature column and several provider columns): fit on tablet with the feature
  column at 30% and its text wrapping; on phones the table keeps readable columns and scrolls sideways inside
  its frame, the feature column pinned.
- **Hero with a glyph field behind its lower half** (home): headline, install box, buttons and intro first, then
  the field as its own full-width row, then the trust line and status, then the proofs (three across on
  tablet, stacked on phones). Purely decorative strips and glows are dropped.
- **Illustration rows** (number | illustration | point): the number, the illustration full width at its own
  proportions, then the point and its button.
- **Plan cards with a table in the last one**: two to a row on tablet, the last across both on its side
  (name and price left, its table right); one column on phones.
- **Tap targets**: 4.4rem (44px) or more, including icon buttons (extend the hit area with a pseudo-element).
