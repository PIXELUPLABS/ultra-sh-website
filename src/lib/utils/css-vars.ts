import type { CSSProperties } from "react";

/** Inline style with CSS custom properties (`--name`), typed for React. */
export const cssVars = (vars: Record<`--${string}`, string | number>, style: CSSProperties = {}): CSSProperties =>
  ({ ...style, ...vars }) as CSSProperties;
