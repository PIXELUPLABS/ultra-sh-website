import type { EffectScope } from "@/lib/effects/effect-scope";
import { matches } from "@/lib/dom/media";
import { originalText, scrambleOnce } from "@/lib/motion/scramble";

/**
 * The archive cards' illustrations move a little while their card is hovered (styles/sections/archive.css):
 * each SVG has its moving parts grouped (.pc-lift: rises by its --lift; .pc-type: its lines retype). A card's
 * <img> is swapped for the same SVG inline once it comes within a screen of the viewport (hover can't reach
 * inside an <img>); it looks identical, except that its callout (leader, dot and label) then shows only while
 * the card is hovered, its label decoding in after the leader has drawn. Mouse / pen only, and not with reduced motion: there the images stay.
 */
export function initCardArt(scope: EffectScope): void {
  if (scope.reduceMotion || !matches("(hover: hover) and (pointer: fine)")) return;
  const medias = [...document.querySelectorAll<HTMLElement>(".post__media")];
  if (!medias.length) return;
  const cache = new Map<string, Promise<string | null>>();
  const load = (src: string) => {
    if (!cache.has(src)) cache.set(src, fetch(src).then((r) => (r.ok ? r.text() : null)).catch(() => null));
    return cache.get(src)!;
  };

  const inline = async (media: HTMLElement) => {
    const pic = media.querySelector<HTMLImageElement>(":scope > img");
    if (!pic) return;
    const svg = await load(pic.getAttribute("src")!);
    if (scope.disposed || !svg?.includes('class="pc-art"') || !pic.isConnected) return;
    const holder = document.createElement("div");
    holder.className = "post__art";
    holder.setAttribute("aria-hidden", "true");
    holder.innerHTML = svg;
    pic.replaceWith(holder);
    scope.add(() => holder.replaceWith(pic));
  };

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
  medias.forEach((m) => near.observe(m));

  // the callout's label decodes in as it appears (after the leader and dot, styles/sections/archive.css)
  medias.forEach((media) => {
    const tag = media.querySelector<HTMLElement>(".post__tag");
    const card = media.closest<HTMLElement>(".post");
    if (!tag || !card) return;
    const text = originalText(tag);
    scope.add(() => {
      tag.textContent = text;
      delete tag.dataset.originalText;
    });
    scope.on(card, "mouseenter", scope.safe(() => {
      if (media.querySelector(".post__art")) scrambleOnce(tag, text, 0.6);
    }));
  });
}
