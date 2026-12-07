import type { CSSProperties } from "react";
import { img } from "@/lib/utils/asset";

/**
 * The glyph pattern behind a split head's headline (top right), faded toward the bottom and the left.
 * `raise` moves it up (rem), for a head that sits lower in its section.
 */
export function PatternArt({ raise = 0 }: { raise?: number }) {
  return (
    <div className="pattern-art" aria-hidden="true" style={{ "--raise": `${raise}rem` } as CSSProperties}>
      <img className="pattern-art__img" src={img("blog/hero-pattern.webp")} alt="" width={1826} height={620} />
      <span className="pattern-art__fade pattern-art__fade--y"></span>
      <span className="pattern-art__fade pattern-art__fade--x"></span>
    </div>
  );
}
