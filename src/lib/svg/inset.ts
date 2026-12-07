/** CSS `inset` shorthand of % values → [top, right, bottom, left] as fractions (non-% values count as 0). */
export function parseInset(value: string | null | undefined): [number, number, number, number] {
  const v = (value || "").trim().split(/\s+/).filter(Boolean).map((p) => (p.endsWith("%") ? parseFloat(p) / 100 : 0));
  if (!v.length) return [0, 0, 0, 0];
  const [t, r = t, b = t, l = r] = v;
  return [t, r, b, l];
}
