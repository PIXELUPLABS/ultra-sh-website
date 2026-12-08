import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { remPx } from "@/lib/dom/root-scale";
import { CITIES, type City } from "../../data/cities";

/** "32.78° N" → 32.78, "96.80° W" → −96.8 */
const deg = (s: string) => parseFloat(s) * (/[SW]/.test(s) ? -1 : 1);

/** Least-squares line through (a, b) pairs: b ≈ k·a + m. */
function fit(pairs: [number, number][]): { k: number; m: number } {
  const n = pairs.length, sa = pairs.reduce((t, p) => t + p[0], 0), sb = pairs.reduce((t, p) => t + p[1], 0);
  const saa = pairs.reduce((t, p) => t + p[0] * p[0], 0), sab = pairs.reduce((t, p) => t + p[0] * p[1], 0);
  const k = (n * sab - sa * sb) / (n * saa - sa * sa);
  return { k, m: (sb - k * sa) / n };
}

/** Great-circle distance in km. */
function km(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const r = Math.PI / 180, a = Math.sin(((lat2 - lat1) * r) / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lon2 - lon1) * r) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(a)));
}

const pad = (v: number, whole: number) => Math.abs(v).toFixed(2).padStart(whole + 3, "0");
const fmtLat = (v: number) => `${pad(v, 2)}° ${v < 0 ? "S" : "N"}`;
const fmtLon = (v: number) => `${pad(v, 3)}° ${v < 0 ? "W" : "E"}`;

/**
 * The map's aim (components/locations/map-aim.tsx), after the home hero's crosshair: while a mouse is over
 * the map (not its buttons, pager or card) the OS cursor gives way to hairlines through the pointer, and the
 * tags read the pointer's real position. The map is equirectangular, so longitude and latitude are straight
 * lines through the cities' own coordinates; the reading follows the zoom.
 */
export function initMapAim(scope: EffectScope): void {
  if (!hasFinePointer()) return;
  const stage = document.querySelector<HTMLElement>("[data-locations]");
  const aim = stage?.querySelector<HTMLElement>("[data-map-aim]");
  const canvas = stage?.querySelector<HTMLElement>("[data-map]");
  const dots = stage?.querySelector<HTMLElement>(".loc__dots");
  const cards = stage?.querySelector<HTMLElement>(".loc__cards");
  if (!stage || !aim || !canvas || !dots) return;
  const lonTag = aim.querySelector<HTMLElement>("[data-aim-lon]")!;
  const latTag = aim.querySelector<HTMLElement>("[data-aim-lat]")!;
  const nearTag = aim.querySelector<HTMLElement>("[data-aim-near]")!;

  // map units (the 1392 × 640 frame) ↔ degrees, from the five cities
  const lonFit = fit(CITIES.map((c) => [c.x, deg(c.lon)]));
  const latFit = fit(CITIES.map((c) => [c.y, deg(c.lat)]));
  const places = CITIES.map((c: City) => ({ code: c.code, name: c.name, lat: deg(c.lat), lon: deg(c.lon) }));

  let px = 0, py = 0, raf = 0, on = false;
  const set = (k: string, v: number) => aim.style.setProperty(k, `${v.toFixed(1)}px`);

  const draw = () => {
    raf = 0;
    const s = stage.getBoundingClientRect(), c = canvas.getBoundingClientRect(), k = cards?.getBoundingClientRect();
    // the aim's frame: the visible map, so up to the card where the card sits on the map (desktop)
    const right = k && k.top < c.bottom && k.left > c.left ? k.left - remPx() * 1.2 : c.right;
    const x0 = c.left - s.left, x1 = right - s.left, y0 = c.top - s.top, y1 = c.bottom - s.top;
    const x = px - s.left, y = py - s.top;
    const inside = x > x0 && x < x1 && y > y0 && y < y1;
    if (inside !== on) {
      on = inside;
      stage.classList.toggle("is-aiming", on);
    }
    if (!on) return;
    set("--x0", x0); set("--x1", x1); set("--y0", y0); set("--y1", y1); set("--ax", x); set("--ay", y);
    // the pointer in map units (the dotted map's box follows the zoom), then in degrees
    const d = dots.getBoundingClientRect();
    const ux = ((px - d.left) / d.width) * 1392, uy = ((py - d.top) / d.height) * 640;
    const lon = Math.max(-180, Math.min(180, lonFit.k * ux + lonFit.m)), lat = Math.max(-90, Math.min(90, latFit.k * uy + latFit.m));
    lonTag.textContent = fmtLon(lon);
    latTag.textContent = fmtLat(lat);
    let best = places[0], bd = Infinity;
    places.forEach((p) => {
      const dd = km(lat, lon, p.lat, p.lon);
      if (dd < bd) {
        bd = dd;
        best = p;
      }
    });
    nearTag.textContent = `${best.code} ${best.name} · ${Math.round(bd).toLocaleString("en-US")} km`;
    // the near tag flips to the pointer's left when it would run past the frame
    aim.classList.toggle("is-flip", x + 16 + nearTag.offsetWidth > x1 - 8);
  };
  const queue = () => {
    if (!raf) raf = requestAnimationFrame(draw);
  };
  scope.add(() => {
    cancelAnimationFrame(raf);
    stage.classList.remove("is-aiming");
  });

  scope.on(stage, "pointermove", (e) => {
    if (e.pointerType === "touch") return;
    // over the zoom buttons, the pager, the card or the readout: the normal cursor
    if ((e.target as Element).closest(".loc__zoom-ctl, .loc__pager, .loc__cards, .loc__readout")) {
      px = py = -1e5;
    } else {
      px = e.clientX;
      py = e.clientY;
    }
    queue();
  });
  scope.on(stage, "pointerleave", () => {
    px = py = -1e5;
    queue();
  });
  // the map zooms under a still pointer: keep the reading current
  scope.on(stage, "transitionend", queue);
  scope.on(window, "scroll", () => on && queue(), { passive: true });
}
