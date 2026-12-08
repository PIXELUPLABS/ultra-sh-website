import { BleedImage } from "@/components/ui/bleed-image";
import { GlyphField } from "@/components/ui/glyph-field";
import { img } from "@/lib/utils/asset";

/**
 * The pillar left of the statement: a live glyph field (static art as the fallback) under a top fade,
 * with a soft glow that follows the cursor (effects/gpu/gpu-side-glow.ts).
 */
export function GpuSidePattern() {
  return (
    <div className="gpu__side" aria-hidden="true" data-glyph-host="" data-side-glow="">
      <span className="gs gs--a">
        <span className="rot">
          <BleedImage src={img("gpu-side-a.svg")} inset="-12.45% -2.82%" loading="lazy" />
        </span>
      </span>
      <span className="gs gs--b">
        <span className="rot">
          <img src={img("gpu-side-b.webp")} alt="" loading="lazy" />
        </span>
      </span>
      <GlyphField cell={1.2} color="#D0EF0E" cursor="system" hover={0.5} />
      <canvas className="side-glow"></canvas>
      <span className="gs gs--d"></span>
    </div>
  );
}
