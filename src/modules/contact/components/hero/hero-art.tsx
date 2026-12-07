import { img } from "@/lib/utils/asset";

/** The glyph pattern in the hero's top right, faded out to the left and toward the bottom. */
export function HeroArt() {
  return (
    <div className="c-hero__art" aria-hidden="true">
      {/* the first big image on screen: fetched ahead of the rest */}
      <img src={img("contact-hero-pattern.webp")} alt="" width={1324} height={570} fetchPriority="high" />
      <span className="c-hero__fade c-hero__fade--x"></span>
      <span className="c-hero__fade c-hero__fade--y"></span>
    </div>
  );
}
