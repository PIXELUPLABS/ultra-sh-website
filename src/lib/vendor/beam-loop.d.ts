/** Types for the vendored Beam Loop renderer (Outbound.dev/beam-loop): only the surface this site uses. */

/** Minimum density level (0–10) for one cell of the glyph field. */
export type GlyphFloor = (col: number, row: number, cols: number, rows: number, rand: number) => number;

export interface BeamLoopOptions {
  pattern?: "tunnel" | "glitch" | "gel" | "glyph";
  maxPixels?: number;
  maxDpr?: number;
  reduceMotion?: boolean;
  interactive?: boolean;
  color?: string | null;
  glyphScale?: number;
  glyphGlow?: boolean;
  glyphGlowRad?: number;
  glyphGlowAmt?: number;
  glyphGlowNear?: number;
  glyphCursor?: string;
  glyphTextPx?: number;
  glyphHover?: number;
  glyphFloor?: GlyphFloor | null;
  /** rulers, labels, scanner readout, telemetry (default true) */
  glyphHud?: boolean;
  /** the cell's data beside the cursor (default true) */
  glyphReadout?: boolean;
}

export interface BeamLoop {
  start(): void;
  stop(): void;
  renderAt(seconds: number): void;
  destroy(): void;
}

/** Returns null when the browser has no WebGL2 (the static artwork then stays in place). */
export function createBeamLoop(canvas: HTMLCanvasElement, options?: BeamLoopOptions): BeamLoop | null;
