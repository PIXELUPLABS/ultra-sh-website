import type { GlyphFloor } from "@/lib/vendor/beam-loop";

const hash = (a: number) => {
  const s = Math.sin(a) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * Denser, larger glyphs along the hero field's left side and top edges so the stepped shape reads, kept
 * loose rather than ruled: the band's depth wanders, about a quarter of its cells are knocked out, and
 * the top band thins out towards the right. Matches the CSS clip (a block 21.51% wide at the top-left,
 * full width from 21.19% down). Returns a minimum density level per cell.
 */
export function outlineFloor(cv: HTMLCanvasElement): GlyphFloor {
  const r = cv.getBoundingClientRect();
  const host = cv.closest("section");
  const vb = host ? Math.min(1, Math.max(0.2, (host.getBoundingClientRect().bottom - r.top) / r.height)) : 1;
  return (c, row, cols, rows, rand) => {
    const x = c + 0.5, y = row + 0.5, BX = 0.2151 * cols, SY = 0.2119 * rows, R = cols, B = vb * rows;
    if (y >= B || (y < SY && x >= BX)) return 0; // outside the visible shape
    const seg = (ax: number, ay: number, bx: number, by: number) => {
      const dx = bx - ax, dy = by - ay;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
      return Math.hypot(x - (ax + t * dx), y - (ay + t * dy));
    };
    // left side, top of the top-left block, and the step's top edge (thinning towards the right)
    const d = Math.min(seg(0, 0, 0, B), seg(0, 0, BX, 0), seg(BX, SY, R, SY) * (1 + 1.1 * (x / R)));
    const wander = 0.6 + 0.8 * (0.5 + 0.5 * Math.sin(c * 0.55 + row * 0.31) * Math.cos(c * 0.21 - row * 0.67));
    let level = 9.2 - (2.5 / wander) * d - rand * 1.8;
    const knock = hash(c * 12.9898 + row * 78.233);
    if (knock < 0.26) level -= 3 + knock * 14; // drop ~1 in 4 cells so the band breaks up
    return level;
  };
}
