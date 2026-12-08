import type { CSSProperties } from "react";
import { GlyphField } from "@/components/ui/glyph-field";
import { img } from "@/lib/utils/asset";

/**
 * The glyph pattern behind a split head's headline (top right), faded toward the bottom and the left.
 * `raise` moves it up (rem), for a head that sits lower in its section. `live`: a live glyph field runs in
 * the picture's place (the picture is its fallback, without WebGL2), idle motion only.
 */
export function PatternArt({ raise = 0, live }: { raise?: number; live?: boolean }) {
  return (
    <div className="pattern-art" aria-hidden="true" style={{ "--raise": `${raise}rem` } as CSSProperties}>
      <img className="pattern-art__img" src={img("blog/hero-pattern.webp")} alt="" width={1826} height={620} />
      {live && (
        <div className="pattern-art__live" data-glyph-host="">
          <GlyphField cell={1.9} cellTablet={1.9} cellPhone={1.9} color="#C7FF00" exactCell interactive={false} />
        </div>
      )}
      <span className="pattern-art__fade pattern-art__fade--y"></span>
      <span className="pattern-art__fade pattern-art__fade--x"></span>
    </div>
  );
}
