import type { EffectScope } from "@/lib/effects/effect-scope";
import { matches } from "@/lib/dom/media";
import { mulberry32 } from "@/lib/math/random";

/* Stats: hover glow (Figma 2112:3178).
   A faint grey glyph field shows through a soft spot that eases after the cursor: heavy glyphs (×, ▢,
   ◎, ⌘…) near its centre, light ones (dots, slashes) further out, like the live fields elsewhere on the
   page. The two glyph tiles are drawn once here as SVG (seeded, so they never change); mouse / pen only. */

type GlyphKind = "dot" | "slash" | "plus" | "cross" | "square" | "ring" | "target" | "quad";

/** One glyph in a 20×20 cell at (x, y). */
const GLYPHS: Record<GlyphKind, (x: number, y: number) => string> = {
  dot: (x, y) => `<rect x="${x + 9}" y="${y + 9}" width="2" height="2" fill="#fff" stroke="none"/>`,
  slash: (x, y) => `<path d="M${x + 6} ${y + 14}L${x + 14} ${y + 6}"/>`,
  plus: (x, y) => `<path d="M${x + 10} ${y + 5}V${y + 15}M${x + 5} ${y + 10}H${x + 15}"/>`,
  cross: (x, y) => `<path d="M${x + 5.5} ${y + 5.5}L${x + 14.5} ${y + 14.5}M${x + 14.5} ${y + 5.5}L${x + 5.5} ${y + 14.5}"/>`,
  square: (x, y) => `<rect x="${x + 5}" y="${y + 5}" width="10" height="10" rx="2"/>`,
  ring: (x, y) => `<circle cx="${x + 10}" cy="${y + 10}" r="5"/>`,
  target: (x, y) => `<circle cx="${x + 10}" cy="${y + 10}" r="5"/><circle cx="${x + 10}" cy="${y + 10}" r="1.6" fill="#fff" stroke="none"/>`,
  quad: (x, y) => [[7, 7], [13, 7], [7, 13], [13, 13]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2.2"/>`).join(""),
};

/** A 9×9 tile of random glyphs of the given kinds (`empty`: share of cells left blank) as a CSS url(). */
function glyphTile(rnd: () => number, kinds: GlyphKind[], empty: number): string {
  let s = "";
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (rnd() < empty) continue;
      s += GLYPHS[kinds[Math.floor(rnd() * kinds.length)]](c * 20, r * 20);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round">${s}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function initStatsGlow(scope: EffectScope): void {
  const grid = document.querySelector<HTMLElement>(".stats__grid");
  if (!grid || !matches("(hover: hover)")) return;
  const rnd = mulberry32(7);
  grid.style.setProperty("--glyph-heavy", glyphTile(rnd, ["cross", "square", "ring", "target", "quad", "plus"], 0.12));
  grid.style.setProperty("--glyph-light", glyphTile(rnd, ["dot", "dot", "slash", "slash", "plus"], 0.25));
  scope.add(() => ["--glyph-heavy", "--glyph-light"].forEach((p) => grid.style.removeProperty(p)));

  grid.querySelectorAll<HTMLElement>(".stat").forEach((cell) => {
    const glow = document.createElement("span");
    glow.className = "stat__glow";
    glow.setAttribute("aria-hidden", "true");
    glow.innerHTML = '<i class="stat__glow-tint"></i><i class="stat__glow-light"></i><i class="stat__glow-heavy"></i>';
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
}
