/* Motion config for the problem cards' illustrations (after the "ultra-unwatched-card" reference).
   Parts are Figma layer numbers ("Vector N") in each card's SVG. Callouts are in the drawing's units
   (1 unit = 0.1rem, origin = its top-left): a node on the part at `at`, a horizontal line to x = `to`
   (left or right of it), the label beyond the end node. A `lifted` callout rides up with its part;
   `d` delays it (ms). */

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, k) => a + k);

export interface IllustrationCallout {
  text: string;
  at: [x: number, y: number];
  to: number;
  lifted?: boolean;
  d: number;
}

export interface ProblemIllustration {
  /** the top part, raised by `rise` units while playing, with dashed guides that stretch to it */
  lift?: { ids: number[]; rise: number; guides?: number[] };
  fan?: { ring: number; hub: number; blades: number[] };
  /** traces data pulses along */
  flow?: number[];
  /** chips that pulse warm */
  chip?: number[];
  /** DIMM LEDs that blink */
  leds?: number[];
  /** port outlines that get a blinking lit face */
  lamps?: number[];
  /** heatsink fins that light up in turn */
  fins?: number[];
  /** a light band sweeping the board: its grid lines and top face */
  scan?: { grid: number; top: number };
  callouts: IllustrationCallout[];
}

export const PROBLEM_ILLUSTRATIONS: Record<number, ProblemIllustration> = {
  1: {
    lift: { ids: [1440, 1441, ...range(1443, 1461)], rise: 16, guides: [1438, 1439, 1462] },
    fan: { ring: 1443, hub: 1444, blades: range(1445, 1455) },
    flow: range(1416, 1422),
    chip: [1435],
    callouts: [
      { text: "Fan", at: [212, 92], to: 306, lifted: true, d: 0 },
      { text: "Shared CPU", at: [150, 180], to: -30, d: 160 },
    ],
  },
  2: {
    lift: { ids: range(171, 179), rise: 16, guides: [169, 170, 180] },
    fins: range(174, 179),
    lamps: [154, 158, 162, 166],
    flow: [148, 149, 150],
    chip: [146],
    scan: { grid: 144, top: 141 },
    callouts: [
      { text: "Heatsink", at: [222, 42], to: 306, lifted: true, d: 0 },
      { text: "Network ports", at: [252, 178], to: 8, d: 160 },
    ],
  },
  3: {
    lift: { ids: range(209, 213), rise: 22 },
    leds: [203, 208, 218],
    chip: [210],
    scan: { grid: 192, top: 189 },
    callouts: [
      { text: "Failed DIMM", at: [58, 40], to: -30, lifted: true, d: 0 },
      { text: "DIMM slots", at: [224, 186.6], to: 330, d: 160 },
    ],
  },
};
