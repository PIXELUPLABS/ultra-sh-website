import type { EffectScope } from "@/lib/effects/effect-scope";
import { CITIES } from "../../data/cities";

/** Map zoom levels, from the whole map in. */
const ZOOM_LEVELS = [1, 1.5, 2, 3];

/**
 * Where we are: one city at a time. A marker, or the pager's arrows, picks a city: its marker is ringed,
 * its card shows, the readouts follow it, and zooming keeps it in place (the map scales about it).
 */
export function initLocations(scope: EffectScope): void {
  const stage = document.querySelector<HTMLElement>("[data-locations]");
  if (!stage) return;
  const canvas = stage.querySelector<HTMLElement>("[data-map]")!;
  const zoomEl = stage.querySelector<HTMLElement>("[data-map-zoom]")!;
  const markers = [...stage.querySelectorAll<HTMLButtonElement>(".loc__marker")];
  const cards = [...stage.querySelectorAll<HTMLElement>("[data-card]")];
  const lat = stage.querySelector<HTMLElement>("[data-map-lat]");
  const coords = stage.querySelector<HTMLElement>("[data-readout-coords]");
  const name = stage.querySelector<HTMLElement>("[data-readout-name]");
  const count = stage.querySelector<HTMLElement>("[data-pager-count]");
  const zoomIn = stage.querySelector<HTMLButtonElement>('[data-zoom="in"]');
  const zoomOut = stage.querySelector<HTMLButtonElement>('[data-zoom="out"]');
  let current = 0;
  let level = 0;

  const select = (i: number) => {
    current = (i + CITIES.length) % CITIES.length;
    const c = CITIES[current];
    markers.forEach((m, k) => {
      m.classList.toggle("is-active", k === current);
      m.setAttribute("aria-pressed", String(k === current));
    });
    cards.forEach((card, k) => (card.hidden = k !== current));
    zoomEl.style.setProperty("--ox", String(c.x));
    zoomEl.style.setProperty("--oy", String(c.y));
    canvas.style.setProperty("--ay", String(c.y));
    if (lat) lat.textContent = c.lat;
    if (coords) coords.textContent = `${c.lat} · ${c.lon}`;
    if (name) name.textContent = `${c.name} · ${c.code}`;
    if (count) count.textContent = `${current + 1} / ${CITIES.length}`;
  };

  const zoom = (to: number) => {
    level = Math.max(0, Math.min(ZOOM_LEVELS.length - 1, to));
    zoomEl.style.setProperty("--z", String(ZOOM_LEVELS[level]));
    if (zoomIn) zoomIn.disabled = level === ZOOM_LEVELS.length - 1;
    if (zoomOut) zoomOut.disabled = level === 0;
  };

  markers.forEach((m) => scope.on(m, "click", () => select(Number(m.dataset.city))));
  stage.querySelectorAll<HTMLButtonElement>("[data-pager]").forEach((b) =>
    scope.on(b, "click", () => select(current + (b.dataset.pager === "next" ? 1 : -1))),
  );
  if (zoomIn) scope.on(zoomIn, "click", () => zoom(level + 1));
  if (zoomOut) scope.on(zoomOut, "click", () => zoom(level - 1));

  scope.add(() => {
    select(0);
    zoom(0);
  });
}
