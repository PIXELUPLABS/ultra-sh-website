import { img } from "@/lib/utils/asset";

/** The glyph pattern behind the blog's headline, faded out toward the bottom and the left. */
export function HeroArt() {
  return (
    <div className="b-hero__art" aria-hidden="true">
      <img className="b-hero__pattern" src={img("blog/hero-pattern.webp")} alt="" width={1826} height={620} />
      <span className="b-hero__fade b-hero__fade--y"></span>
      <span className="b-hero__fade b-hero__fade--x"></span>
    </div>
  );
}
