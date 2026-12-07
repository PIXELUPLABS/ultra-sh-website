import { img } from "@/lib/utils/asset";

/**
 * The lime glow from the design's customers card (blurred lines rising from the bottom and a soft disc),
 * shown while its card is hovered. The card is a `.hp-glow-host`; see styles/sections/shared.css.
 */
export function HoverGlow() {
  return (
    <>
      <span className="hp-glow__lines" aria-hidden="true">
        <img src={img("home/why-glow-lines.svg")} alt="" loading="lazy" />
      </span>
      <span className="hp-glow__disc" aria-hidden="true">
        <span>
          <img src={img("home/why-glow.svg")} alt="" loading="lazy" />
        </span>
      </span>
    </>
  );
}
