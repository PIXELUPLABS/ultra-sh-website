import type { CSSProperties } from "react";

interface GridLineProps {
  /** h: full-width rule · v: vertical rule */
  axis: "h" | "v";
  style: CSSProperties;
}

/** One of the thin layout rules drawn across a section (hidden below 900px). */
export function GridLine({ axis, style }: GridLineProps) {
  return <span className={`ln ln--${axis}`} style={style}></span>;
}

/** The small square where two rules cross. */
export function GridNode({ left, top }: { left: string; top: string }) {
  return <span className="node" style={{ left, top }}></span>;
}
