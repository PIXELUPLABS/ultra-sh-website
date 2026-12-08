import type { EffectScope } from "@/lib/effects/effect-scope";
import { matches } from "@/lib/dom/media";
import { remPx } from "@/lib/dom/root-scale";
import { mulberry32 } from "@/lib/math/random";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn } from "@/lib/motion/scramble";

/* The first home page's card hover (its numbers grid, Figma 2112:3178), on the pricing plans and the hero's proofs: a faint glyph
   field shows through a soft spot that eases after the cursor, heavy glyphs (×, ▢, ◎, ⌘…) near its centre
   and light ones (dots, slashes) further out, over a whisper of lime. The two glyph tiles are drawn once
   here as SVG (seeded, so they never change) in the grid's ink colour; mouse / pen only. The card's tint
   is CSS (styles/sections/pricing.css). */

type GlyphKind = "dot" | "slash" | "plus" | "cross" | "square" | "ring" | "target" | "quad";

/** One glyph in a 20×20 cell at (x, y); `ink` fills the solid ones. */
const GLYPHS: Record<GlyphKind, (x: number, y: number, ink: string) => string> = {
  dot: (x, y, ink) => `<rect x="${x + 9}" y="${y + 9}" width="2" height="2" fill="${ink}" stroke="none"/>`,
  slash: (x, y) => `<path d="M${x + 6} ${y + 14}L${x + 14} ${y + 6}"/>`,
  plus: (x, y) => `<path d="M${x + 10} ${y + 5}V${y + 15}M${x + 5} ${y + 10}H${x + 15}"/>`,
  cross: (x, y) => `<path d="M${x + 5.5} ${y + 5.5}L${x + 14.5} ${y + 14.5}M${x + 14.5} ${y + 5.5}L${x + 5.5} ${y + 14.5}"/>`,
  square: (x, y) => `<rect x="${x + 5}" y="${y + 5}" width="10" height="10" rx="2"/>`,
  ring: (x, y) => `<circle cx="${x + 10}" cy="${y + 10}" r="5"/>`,
  target: (x, y, ink) => `<circle cx="${x + 10}" cy="${y + 10}" r="5"/><circle cx="${x + 10}" cy="${y + 10}" r="1.6" fill="${ink}" stroke="none"/>`,
  quad: (x, y) => [[7, 7], [13, 7], [7, 13], [13, 13]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2.2"/>`).join(""),
};

/** A 9×9 tile of random glyphs of the given kinds (`empty`: share of cells left blank) as a CSS url(). */
function glyphTile(rnd: () => number, kinds: GlyphKind[], empty: number, ink: string): string {
  let s = "";
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (rnd() < empty) continue;
      s += GLYPHS[kinds[Math.floor(rnd() * kinds.length)]](c * 20, r * 20, ink);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none" stroke="${ink}" stroke-width="1.3" stroke-linecap="round">${s}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** Every [data-glyph-hover] grid's cards (its children, but not empty spacer cells) get the glow. */
export function initGlyphHover(scope: EffectScope): void {
  if (!matches("(hover: hover)")) return;
  document.querySelectorAll<HTMLElement>("[data-glyph-hover]").forEach((grid) => {
    const ink = grid.dataset.glyphHover || "#ffffff";
    const rnd = mulberry32(7);
    grid.style.setProperty("--glyph-heavy", glyphTile(rnd, ["cross", "square", "ring", "target", "quad", "plus"], 0.12, ink));
    grid.style.setProperty("--glyph-light", glyphTile(rnd, ["dot", "dot", "slash", "slash", "plus"], 0.25, ink));
    scope.add(() => ["--glyph-heavy", "--glyph-light"].forEach((p) => grid.style.removeProperty(p)));

    [...grid.children].filter((c) => c.getAttribute("aria-hidden") !== "true").forEach((child) => {
      const cell = child as HTMLElement;
      const glow = document.createElement("span");
      glow.className = "gglow";
      glow.setAttribute("aria-hidden", "true");
      glow.innerHTML = '<i class="gglow__tint"></i><i class="gglow__light"></i><i class="gglow__heavy"></i>';
      cell.prepend(glow);
      scope.add(() => glow.remove());
      let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
      const step = () => {
        x += (tx - x) * 0.16;
        y += (ty - y) * 0.16;
        glow.style.setProperty("--mx", `${x.toFixed(1)}px`);
        glow.style.setProperty("--my", `${y.toFixed(1)}px`);
        raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(step) : 0;
      };
      scope.add(() => cancelAnimationFrame(raf));
      const aim = (e: PointerEvent, snap: boolean) => {
        if (e.pointerType === "touch") return;
        const r = cell.getBoundingClientRect();
        tx = e.clientX - r.left;
        ty = e.clientY - r.top;
        if (snap) {
          x = tx;
          y = ty;
        }
        if (!raf) raf = requestAnimationFrame(step);
      };
      scope.on(cell, "pointerenter", (e) => aim(e, true));
      scope.on(cell, "pointermove", (e) => aim(e, false));
    });
  });
}

/**
 * The plan prices ($0, $20, $100) and the billing example's figure ($0.76) decode in, the site's text scramble, as the plans come into view: blank
 * until then, then they cycle through the brand letters into their figures, one plan after another. Each
 * keeps its final width throughout, so nothing beside or below it moves.
 */
export function initPlanPrices(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const list = document.querySelector<HTMLElement>(".hp-plans__list");
  const prices = [...document.querySelectorAll<HTMLElement>(".hp-plan__price b")];
  if (!list || !prices.length) return;
  prices.forEach((el) => {
    const text = originalText(el);
    // a fixed width (not a minimum): a scrambled frame can be wider than the figure ("$10H"); it spills into
    // the gap beside it instead of pushing "/ month" along
    // and a fixed height: a scramble frame can be empty for an instant, which collapsed the row
    const r = el.getBoundingClientRect();
    el.style.width = `${(r.width / remPx()).toFixed(3)}rem`;
    el.style.height = `${(r.height / remPx()).toFixed(3)}rem`;
    el.style.flex = "none";
    el.style.whiteSpace = "nowrap";
    el.textContent = " ";
    scope.add(() => {
      el.textContent = text;
      ["width", "height", "flex", "white-space"].forEach((p) => el.style.removeProperty(p));
      delete el.dataset.originalText;
    });
  });
  ScrollTrigger.create({
    trigger: list, start: "top 75%", once: true,
    onEnter: scope.safe(() => prices.forEach((el, i) => scrambleIn(scope, el, 0.1 + i * 0.15))),
  });

  // the billing example's figure ($0.76), held the same way, decodes as its card comes into view
  const example = document.querySelector<HTMLElement>(".hp-example .hp-figure");
  if (!example) return;
  const text = originalText(example);
  const r = example.getBoundingClientRect();
  example.style.width = `${(r.width / remPx()).toFixed(3)}rem`;
  example.style.height = `${(r.height / remPx()).toFixed(3)}rem`;
  example.textContent = "\u00a0";
  scope.add(() => {
    example.textContent = text;
    ["width", "height"].forEach((p) => example.style.removeProperty(p));
    delete example.dataset.originalText;
  });
  ScrollTrigger.create({
    trigger: example.closest(".hp-example") ?? example, start: "top 75%", once: true,
    onEnter: scope.safe(() => scrambleIn(scope, example, 0.15)),
  });
}

/**
 * The why cards' figures (Tier-1, 35,000+, 24/7) decode in, the site's text scramble, one card after another
 * as the cards come into view. Each keeps its size meanwhile, so nothing in its card moves.
 */
export function initWhyFigures(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const cards = document.querySelector<HTMLElement>(".hp-why__cards");
  const figures = [...document.querySelectorAll<HTMLElement>(".hp-why__card .hp-figure")];
  if (!cards || !figures.length) return;
  figures.forEach((el) => {
    const text = originalText(el);
    const r = el.getBoundingClientRect();
    el.style.width = `${(r.width / remPx()).toFixed(3)}rem`;
    el.style.height = `${(r.height / remPx()).toFixed(3)}rem`;
    el.textContent = "\u00a0";
    scope.add(() => {
      el.textContent = text;
      ["width", "height"].forEach((p) => el.style.removeProperty(p));
      delete el.dataset.originalText;
    });
  });
  ScrollTrigger.create({
    trigger: cards, start: "top 75%", once: true,
    onEnter: scope.safe(() => figures.forEach((el, i) => scrambleIn(scope, el, 0.1 + i * 0.15))),
  });
}

/**
 * The price comparison's lead figure ($0.0151) decodes in, the site's text scramble, as its block comes into
 * view: blank until then, held at its size meanwhile, so nothing around it moves.
 */
export function initPricesFigure(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const el = document.querySelector<HTMLElement>(".hp-prices__fig .hp-figure");
  if (!el) return;
  const text = originalText(el);
  const r = el.getBoundingClientRect();
  el.style.width = `${(r.width / remPx()).toFixed(3)}rem`;
  el.style.height = `${(r.height / remPx()).toFixed(3)}rem`;
  el.textContent = "\u00a0";
  scope.add(() => {
    el.textContent = text;
    ["width", "height"].forEach((p) => el.style.removeProperty(p));
    delete el.dataset.originalText;
  });
  ScrollTrigger.create({
    trigger: el.closest(".hp-prices__fig") ?? el, start: "top 75%", once: true,
    onEnter: scope.safe(() => scrambleIn(scope, el, 0.15)),
  });
}
