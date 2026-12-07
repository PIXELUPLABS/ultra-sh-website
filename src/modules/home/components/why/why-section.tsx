import { Eyebrow } from "@/components/ui/eyebrow";
import { GridLine } from "@/components/ui/grid-line";
import { Notch } from "@/components/ui/notch";
import { WHY_POINTS } from "../../data/why";
import { WhyArt } from "./why-art";

/**
 * 06 · Why Ultra: three points beside the server drawing. Desktop: the section holds (pinned) while
 * each point lights up and the lime bar moves to it. Tablets / phones: the stage stays on screen
 * (sticky) while the section scrolls past, and the points switch in place the same way
 * (effects/why/why-points.ts).
 */
export function WhySection() {
  return (
    <section className="why" id="why">
      {/* runs from the left edge to the server's bottom-left edge, which crosses this height at 75rem */}
      <GridLine axis="h" style={{ top: "calc(56.8rem + var(--why-pad, 0px))", right: "auto", width: "75.1rem" }} />
      <div className="why__stage">
        <div className="why__head">
          <Eyebrow label="Why Ultra?" bracket="lime" />
        </div>
        <div className="why__body" data-why="">
          <div className="why__texts">
            {WHY_POINTS.map((text) => (
              <p className="why__text" data-why-text="" key={text}>
                {text}
              </p>
            ))}
          </div>
          <div className="why__bars" aria-hidden="true">
            {WHY_POINTS.map((text) => (
              <span key={text}>
                <i></i>
              </span>
            ))}
          </div>
        </div>
        <WhyArt />
      </div>
      <GridLine axis="v" style={{ left: "48.8rem", top: 0, bottom: 0 }} />
      <Notch src="notch-why-bottom.svg" position="bl" />
      <Notch src="notch-why-top.svg" position="tl" />
    </section>
  );
}
