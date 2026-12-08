import type { Cleanup } from "@/lib/dom/disposer";
import { prefersReducedMotion } from "@/lib/dom/media";

/* The page change, after webisoft.com's: a grid of black tiles (11 × 11; 6 × 10 under 700px) that fade in,
   each after its own random wait, to cover the page; then the browser loads the next page, which opens
   under the same tiles fading out in a new random order.
     every tile: a random wait of 0–0.35s, then a 0.3s cosine fade, so the whole cover takes 0.65s */

const STAGGER = 0.35;
const CELL = 0.3;
const TOTAL = STAGGER + CELL;
/** sessionStorage key: set before leaving, so the next page opens covered (see ROOT_SCALE_BOOT_SCRIPT) */
export const CURTAIN_KEY = "ultra-curtain";
/** html class the boot script sets on a page reached through the transition: a black cover until the tiles take over */
export const CURTAIN_CLASS = "is-curtain";
/** how long the opening waits for the page to be ready (fonts, html.is-loading gone) before it uncovers anyway (ms) */
const MAX_WAIT = 1200;
const COLOUR = "0, 0, 0";

interface Tile {
  x: number;
  y: number;
  delay: number;
}

/** the opening has started on this document */
let arriving = false;

const grid = () => (window.innerWidth >= 700 ? { cols: 11, rows: 11 } : { cols: 6, rows: 10 });
/** 0 → 1 over a tile's own fade, after its wait */
const tileShare = (t: number, delay: number) => {
  if (t <= delay) return 0;
  if (t >= delay + CELL) return 1;
  return 0.5 * (1 - Math.cos((Math.PI * (t - delay)) / CELL));
};

function createCanvas(): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; w: number; h: number; tiles: Tile[]; cw: number; ch: number } | null {
  const canvas = document.createElement("canvas");
  canvas.className = "page-curtain";
  canvas.setAttribute("aria-hidden", "true");
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.scale(dpr, dpr);
  // in the body (React drops nodes it doesn't own from the root). While the body fades in from html.is-loading,
  // its tiles fade with it over the page's black backdrop, so the cover still reads as black
  document.body.appendChild(canvas);
  const { cols, rows } = grid();
  const tiles: Tile[] = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) tiles.push({ x, y, delay: Math.random() * STAGGER });
  return { canvas, ctx, w, h, tiles, cw: w / cols, ch: h / rows };
}

/** Run the tiles: `cover` fades them in (0 → black), otherwise out (black → clear). */
function runTiles(cover: boolean, onDone?: () => void): () => void {
  const c = createCanvas();
  if (!c) {
    onDone?.();
    return () => {};
  }
  const { canvas, ctx, w, h, tiles, cw, ch } = c;
  let raf = 0;
  const start = performance.now();
  const draw = (now: number) => {
    const t = Math.min((now - start) / 1000, TOTAL);
    ctx.clearRect(0, 0, w, h);
    tiles.forEach(({ x, y, delay }) => {
      const s = tileShare(t, delay);
      const a = cover ? s : 1 - s;
      if (a <= 0) return;
      ctx.fillStyle = `rgba(${COLOUR}, ${a})`;
      // a pixel over, so neighbouring tiles leave no hairline between them
      ctx.fillRect(x * cw, y * ch, cw + 1, ch + 1);
    });
    if (t < TOTAL) raf = requestAnimationFrame(draw);
    else {
      if (!cover) canvas.remove();
      onDone?.();
    }
  };
  draw(start);
  raf = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(raf);
    canvas.remove();
  };
}

/** A click that should leave through the tiles: a plain left click on a link to another page of this site. */
function leavingLink(e: MouseEvent): HTMLAnchorElement | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.("a[href]");
  if (!(a instanceof HTMLAnchorElement)) return null;
  if ((a.target && a.target !== "_self") || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return null;
  // a jump within this page (same path, a #hash) scrolls instead
  if (url.pathname === location.pathname && url.search === location.search && (url.hash || a.getAttribute("href")?.startsWith("#"))) return null;
  return a;
}

/**
 * Starts the page change on this page: uncovers it if it was reached through the tiles, and makes every
 * link to another page of the site cover the screen first. Returns its cleanup.
 */
export function initPageTransition(): Cleanup {
  const root = document.documentElement;
  const cleanups: Array<() => void> = [];
  const reduce = prefersReducedMotion();

  // arriving: the boot script put a black cover up (html.is-curtain); swap it for the tiles once the page
  // is ready, and fade them out. Once per page load, outside the cleanup: the opening belongs to the
  // document, not to the component (React runs effects twice in development)
  if (root.classList.contains(CURTAIN_CLASS) && !arriving) {
    arriving = true;
    sessionStorage.removeItem(CURTAIN_KEY);
    if (reduce) root.classList.remove(CURTAIN_CLASS);
    else {
      let opened = false;
      const open = () => {
        if (opened) return;
        opened = true;
        observer.disconnect();
        clearTimeout(timer);
        runTiles(false);
        root.classList.remove(CURTAIN_CLASS);
      };
      const observer = new MutationObserver(() => !root.classList.contains("is-loading") && requestAnimationFrame(open));
      const timer = setTimeout(open, MAX_WAIT);
      if (root.classList.contains("is-loading")) observer.observe(root, { attributes: true, attributeFilter: ["class"] });
      else requestAnimationFrame(open);
    }
  }

  // leaving: cover, then load the next page
  let leaving = false;
  const onClick = (e: MouseEvent) => {
    if (reduce || leaving) return;
    const a = leavingLink(e);
    if (!a) return;
    e.preventDefault();
    leaving = true;
    const href = a.href;
    sessionStorage.setItem(CURTAIN_KEY, "1");
    runTiles(true, () => location.assign(href));
  };
  document.addEventListener("click", onClick);
  cleanups.push(() => document.removeEventListener("click", onClick));

  // back / forward from the browser's page cache shows the page as it was left, covered: clear it
  const onShow = (e: PageTransitionEvent) => {
    if (!e.persisted) return;
    leaving = false;
    sessionStorage.removeItem(CURTAIN_KEY);
    document.querySelectorAll(".page-curtain").forEach((c) => c.remove());
    root.classList.remove(CURTAIN_CLASS);
  };
  window.addEventListener("pageshow", onShow);
  cleanups.push(() => window.removeEventListener("pageshow", onShow));

  return () => cleanups.forEach((fn) => fn());
}
