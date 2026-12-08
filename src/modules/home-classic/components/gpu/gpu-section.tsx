import { BleedImage } from "@/components/ui/bleed-image";
import { GridLine, GridNode } from "@/components/ui/grid-line";
import { img } from "@/lib/utils/asset";
import { GPU_SPEC } from "../../data/gpu";
import { GpuFigure } from "./gpu-figure";
import { GpuSidePattern } from "./gpu-side-pattern";

/**
 * The statement and the GPU. On desktop the section holds while you scroll: the title rises in, the
 * GPU assembles and its callouts draw (effects/gpu/gpu-scroll.ts).
 */
export function GpuSection() {
  return (
    <section className="gpu" data-gpu-section="">
      <GridLine axis="v" style={{ left: "22.3rem", top: 0, bottom: 0 }} />
      <GridLine axis="v" style={{ left: "37.3rem", top: 0, bottom: 0 }} />
      <GridLine axis="h" style={{ top: "17rem" }} />
      <GridLine axis="v" style={{ left: "2.4rem", top: 0, bottom: 0 }} />
      <GridLine axis="v" style={{ left: "141.6rem", top: 0, bottom: 0 }} />
      <GridNode left="37rem" top="16.7rem" />

      <GpuSidePattern />
      <div className="gpu__glow" aria-hidden="true">
        <span className="rot">
          <BleedImage src={img("gpu-side-glow.svg")} inset="-62.83% -43.36%" loading="lazy" />
        </span>
      </div>

      <p className="gpu__spec">
        {GPU_SPEC.map((line) => (
          <span data-scramble-text="" key={line}>
            {line}
          </span>
        ))}
      </p>

      <div className="gpu__stage">
        {/* section 2's title rises with the pinned scroll, not with the other headlines */}
        <h2 className="gpu__title" data-split="">
          <span className="ind"></span>Cheap VMs do what they’re Told. Nothing<span className="dim"> more. Cheap VMs do what they’re Told. Nothing more.</span>
        </h2>
        <GpuFigure />
      </div>
    </section>
  );
}
