import type { EffectScope } from "@/lib/effects/effect-scope";

/**
 * Animated isometric illustrations ([data-iso] wrapping an <img> of a prepared SVG, its parts named for
 * animation: the home page's difference rows, the company page's values). Each loads as a plain image;
 * within a screen of the viewport its SVG is fetched and put inline, then it assembles once well into view
 * (.is-in), and its idle motion runs only while it is on screen (.is-visible). The motion itself is CSS
 * (styles/components/iso-art.css and each page's choreography). With reduced motion the images stay.
 * A wrap may name its SVG in data-iso-src when its image is a raster of the same art (the blog's featured
 * illustration, the first view's largest image).
 */
export function initIsoArt(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const wraps = [...document.querySelectorAll<HTMLElement>("[data-iso]")];
  if (!wraps.length) return;

  const enter = scope.observe(
    new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          enter.unobserve(e.target);
        }),
      { threshold: 0.35 },
    ),
  );
  const visible = scope.observe(
    new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("is-visible", e.isIntersecting))),
  );

  const inline = async (wrap: HTMLElement) => {
    const pic = wrap.querySelector("img");
    if (!pic) return;
    let svg: string;
    try {
      const res = await fetch(wrap.dataset.isoSrc ?? pic.getAttribute("src")!);
      if (!res.ok) return;
      svg = await res.text();
    } catch {
      return; // the image stays
    }
    if (scope.disposed || !svg.includes("<svg")) return;
    const original = wrap.innerHTML;
    wrap.innerHTML = svg;
    // decorative art (empty alt) stays out of the accessibility tree, as its image was
    if (pic.alt) {
      wrap.setAttribute("role", "img");
      wrap.setAttribute("aria-label", pic.alt);
    } else wrap.setAttribute("aria-hidden", "true");
    wrap.classList.add("is-armed");
    scope.add(() => {
      wrap.classList.remove("is-armed", "is-in", "is-visible");
      wrap.removeAttribute("role");
      wrap.removeAttribute("aria-label");
      wrap.removeAttribute("aria-hidden");
      wrap.innerHTML = original;
    });
    enter.observe(wrap);
    visible.observe(wrap);
  };

  // within a screen of the viewport: fetch and inline it (it's hidden until it scrolls in, so the swap is unseen)
  const near = scope.observe(
    new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          near.unobserve(e.target);
          void inline(e.target as HTMLElement);
        }),
      { rootMargin: "100% 0px" },
    ),
  );
  wraps.forEach((w) => near.observe(w));
}
