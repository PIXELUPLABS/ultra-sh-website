import { whenPageRevealed } from "@/lib/dom/page-reveal";

const textCache = new Map<string, Promise<string>>();

/** Fetched once the page is shown: the artwork is inlined after the first paint, not in its way. */
function fetchText(src: string): Promise<string> {
  let p = textCache.get(src);
  if (!p) {
    p = whenPageRevealed().then(() => fetch(src)).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`${src}: ${r.status}`))));
    p.catch(() => textCache.delete(src));
    textCache.set(src, p);
  }
  return p;
}

/** Parse SVG markup into a fresh, detached <svg> element (null when there is none). */
export function parseSvg(markup: string): SVGSVGElement | null {
  const holder = document.createElement("div");
  holder.innerHTML = markup.trim();
  return holder.querySelector("svg");
}

/**
 * Fetch an SVG file (each file once per page) and return a fresh copy of its <svg>, so artwork shown as
 * an <img> can be inlined and animated part by part.
 */
export async function loadSvg(src: string): Promise<SVGSVGElement> {
  const svg = parseSvg(await fetchText(src));
  if (!svg) throw new Error(`${src}: no <svg>`);
  return svg;
}
