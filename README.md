# Ultra.sh website

The Ultra.sh landing page, built with [Next.js](https://nextjs.org) (App Router), React and TypeScript.
Motion uses [GSAP](https://gsap.com) (ScrollTrigger, ScrambleText, SplitText) and [Lenis](https://lenis.darkroom.engineering)
for smooth scrolling. The live glyph fields come from the vendored Beam Loop WebGL2 renderer.

## Commands

```bash
npm install       # once
npm run dev       # http://localhost:3000
npm run build     # production build
npm start         # serve the production build
npm run lint      # ESLint
npm run typecheck # TypeScript
```

## Deploy

Every push to `main` publishes the site to GitHub Pages (https://pixeluplabs.github.io/ultra-sh-website/)
through `.github/workflows/deploy-pages.yml`: it builds a static export (`out/`) under the repo's path by
setting `PAGES_BASE_PATH` (see `next.config.ts`). The repo's Settings → Pages → Source must be "GitHub Actions".
To try the export locally: `PAGES_BASE_PATH=/ultra-sh-website npm run build`.

## Structure

```
src/
  app/                 routes: layout.tsx (fonts, metadata), page.tsx (/), contact/, blog/, company/, compare/, globals.css (the one CSS entry)
  components/
    layout/            site chrome: site-nav, site-footer, announcement-bar and their links (each page renders its own)
    sections/          sections used by more than one page: cta (+ the inner pages' settings), split-head, pattern-art,
                       benchmark-row (the CPU chart's bar)
    ui/                shared building blocks: scramble-button, eyebrow, section-header, split-heading, stepped-slider, glyph-field…
  config/              site-wide settings: site.ts (copy, nav and footer links), fonts.ts (next/font)
  lib/                 framework-free helpers, reusable anywhere
    dom/               disposer, media queries, root scale, restoring DOM after an effect
    effects/           effect-scope: what every page effect gets (motion preference, teardown, GSAP context);
                       init-inner-page: the shared start-up of the inner pages;
                       stepped-slider: the calculator sliders' behaviour (compare)
    glyph-field/       starts the Beam Loop fields on canvas[data-glyph-field]
    math/  svg/  utils/
    motion/            GSAP setup, text scramble, word splitting, smooth scroll
    vendor/            third-party code kept as shipped (beam-loop)
  modules/
    home/              the landing page (/): hero with install box, CPU chart, the difference, features,
                       compare prices, pricing, why Ultra.sh
      home-page.tsx    composes the sections
      home-effects.tsx client component that starts the page's behaviour
      components/      one folder per section, split into small components
      data/            the page's content and figures (no markup, no logic)
      effects/         the page's behaviour: install box, chart roll-out, headline reveals
      styles/          section styles and their breakpoints
    contact/           the contact page (/contact): the same layout (components, data, effects, lib, styles)
    blog/              the blog (/blog): featured post, archive with search and topics
    company/           the company page (/company): team, values, network and regions
    compare/           the compare page (/compare): CPU chart, fleet calculator, capabilities table, providers
  styles/              shared styles: tokens, reset, shared components, chrome, shared breakpoints
public/assets/img/     images and SVG artwork
```

### How it fits together

- **Markup is server-rendered.** Each section is a server component that renders static markup from `data/`.
  The classes (`hp-hero__title`, `prow__fill`…) and `data-*` hooks are the contract between markup, styles and effects.
- **Behaviour runs after the page loads.** Each page's effects component calls `initInnerPage(...effects)`
  (`lib/effects/init-inner-page.ts`): the shared start-up (scale, smooth scroll, nav, hover scrambles, glyph
  fields), then the page's own effects. Every effect takes an `EffectScope` and registers its own teardown, so unmounting (React
  Strict Mode, Fast Refresh) stops everything and puts the DOM back the way it was.
- **One stylesheet entry.** `src/app/globals.css` imports every partial in cascade order: foundations, shared
  components, chrome, home sections, then the breakpoint overrides. Keep that order when adding styles.
- **Start-up cost.** Glyph fields further down start on approach; on touch screens one near the top starts on
  the first scroll or touch (its static art shows until then). Images below the first screen use
  `loading="lazy"` (layout never depends on them).
  Images are lossless WebP; the display font is a Latin-subset WOFF2.
- **Sizing.** On desktop `1rem` = viewport width / 144 (10px at the 1440px design), so rem values are Figma px / 10.
  A boot script in `<head>` sets this before first paint; below 900px the stylesheet's `clamp()` takes over.

### Conventions

- File names are kebab-case (`site-nav.tsx`, `calculator-model.ts`); components are PascalCase exports.
- Content and numbers go in `data/`; pure logic in `lib/`; DOM behaviour in `effects/`; markup in `components/`.
- Page-specific code lives in its module (`modules/<page>`); anything shared by two pages moves to `src/components` or `src/lib`.
- Links to another page go through `route()` (`lib/utils/route.ts`), files in `public/` through `asset()` / `img()`:
  both add the GitHub Pages base path.
- Responsive layouts are derived from the desktop frames by the rules in `CLAUDE.md`.
