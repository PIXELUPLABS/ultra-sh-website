/**
 * Figma px → rem at the design scale (1rem = 10px), at most 4 decimals with trailing zeros dropped.
 * Note: as in the original drawing code, 0 comes out as "rem", which the browser ignores, leaving that
 * box edge or size at its default; the layer positions are tuned to this, so it is kept.
 */
export const pxToRem = (px: number): string => (px / 10).toFixed(4).replace(/\.?0+$/, "") + "rem";
