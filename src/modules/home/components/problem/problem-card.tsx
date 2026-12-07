import { ScrambleButton } from "@/components/ui/scramble-button";
import { cssVars } from "@/lib/utils/css-vars";
import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";
import type { Problem } from "../../data/problems";

interface ProblemCardProps {
  problem: Problem;
  /** its place in the stack (the sticky offset) */
  index: number;
  last: boolean;
}

/**
 * A problem card. The illustration is inlined and animated part by part while the card is in view,
 * with callouts on hover (effects/problem); the cards stack as you scroll on desktop.
 */
export function ProblemCard({ problem, index, last }: ProblemCardProps) {
  const { id, number, art, title, titleDim, dim, text, wideText } = problem;
  return (
    <article className={cx("pcard", last && "pcard--last")} style={cssVars({ "--i": index })}>
      <div className="pcard__in">
        <div className="pcard__main">
          <p className="pcard__num" data-scramble-text="">
            {number}
          </p>
          <div className="pcard__art">
            <div className="pill" data-pill={id} data-float="">
              <img src={img(art.src)} alt={art.alt} loading="lazy" width={art.width} height={art.height} />
            </div>
          </div>
        </div>
        <div className="pcard__copy">
          <h3 className="pcard__title">
            {title}
            <span className={dim}>{titleDim}</span>
          </h3>
          <div className="pcard__foot">
            <p className={cx("pcard__text", wideText && "pcard__text--wide")}>{text}</p>
            <ScrambleButton variant="light" size="sm" href="#why" label="Learn more" />
          </div>
        </div>
      </div>
    </article>
  );
}
