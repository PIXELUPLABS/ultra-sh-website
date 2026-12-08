import type { EffectScope } from "@/lib/effects/effect-scope";
import { remPx } from "@/lib/dom/root-scale";
import { REGIONS } from "../data/regions";

/** Least-squares line through (a, b) pairs: b ≈ k·a + m. */
function fit(pairs: [number, number][]): { k: number; m: number } {
  const n = pairs.length, sa = pairs.reduce((t, p) => t + p[0], 0), sb = pairs.reduce((t, p) => t + p[1], 0);
  const saa = pairs.reduce((t, p) => t + p[0] * p[0], 0), sab = pairs.reduce((t, p) => t + p[0] * p[1], 0);
  const k = (n * sab - sa * sb) / (n * saa - sa * sa);
  return { k, m: (sb - k * sa) / n };
}

const fmt = (v: number, pos: string, neg: string, whole: number) => `${Math.abs(v).toFixed(2).padStart(whole + 3, "0")}° ${v < 0 ? neg : pos}`;

/**
 * The region cards' maps read out the coordinates under the pointer, at the map's bottom right, while it is
 * over them (a tap shows them on touch). The cards share one equirectangular world map, shifted per region:
 * its units ↔ degrees come from the five cities' own coordinates (a marker's centre less its card's shift).
 */
export function initMapCoords(scope: EffectScope): void {
  const maps = [...document.querySelectorAll<HTMLElement>(".co-map[data-map-x]")];
  if (!maps.length) return;
  const cities = REGIONS.flatMap((r) => r.markers.map((m) => ({ wx: m.x + 4 - r.map.x, wy: m.y + 4 - r.map.y, lat: m.lat, lon: m.lon })));
  const lonFit = fit(cities.map((c) => [c.wx, c.lon]));
  const latFit = fit(cities.map((c) => [c.wy, c.lat]));

  maps.forEach((map) => {
    const out = map.querySelector<HTMLElement>("[data-map-coords]");
    if (!out) return;
    const ox = Number(map.dataset.mapX), oy = Number(map.dataset.mapY);
    let timer = 0;
    const read = (e: PointerEvent) => {
      const r = map.getBoundingClientRect(), unit = remPx() / 10; // the map's units: px of its 322 × 220 frame at 1rem = 10px
      const wx = (e.clientX - r.left) / unit - ox, wy = (e.clientY - r.top) / unit - oy;
      const lon = Math.max(-180, Math.min(180, lonFit.k * wx + lonFit.m)), lat = Math.max(-90, Math.min(90, latFit.k * wy + latFit.m));
      out.textContent = `${fmt(lat, "N", "S", 2)} · ${fmt(lon, "E", "W", 3)}`;
      map.classList.add("is-reading");
    };
    scope.on(map, "pointermove", (e) => {
      if (e.pointerType !== "touch") read(e);
    });
    scope.on(map, "pointerleave", (e) => {
      if (e.pointerType !== "touch") map.classList.remove("is-reading");
    });
    // touch: a tap reads that point for a moment
    scope.on(map, "pointerdown", (e) => {
      if (e.pointerType !== "touch") return;
      read(e);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => map.classList.remove("is-reading"), 1800);
    });
    scope.add(() => {
      window.clearTimeout(timer);
      map.classList.remove("is-reading");
    });
  });
}
