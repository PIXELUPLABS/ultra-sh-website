import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { DIFFERENCE_COPY, DIFFERENCE_ROWS } from "../../data/difference";

/** 03 · The difference: three rows, each an illustration between its number and its point. */
export function DifferenceSection() {
  return (
    <section className="inner-section hp-diff" id="difference" aria-labelledby="diff-title">
      <div className="hp-diff__head">
        <div className="hp-diff__lead">
          <Eyebrow label={DIFFERENCE_COPY.eyebrow} bracket="lime" plain />
        </div>
        <div className="hp-diff__title-col">
          <SplitHeading id="diff-title" className="split-display hp-title hp-diff__title" indent="2.7em">
            Fastest. <span className="split-dim">And a tenth of the price.</span>
          </SplitHeading>
        </div>
      </div>
      {DIFFERENCE_ROWS.map((row) => (
        <article className="hp-diff__row" key={row.code} aria-labelledby={`diff-${row.code}`}>
          <p className="hp-diff__code">{row.code}</p>
          <div className="hp-diff__art">
            <img src={img(row.image)} alt={row.alt} width={695} height={540} loading="lazy" />
          </div>
          <div className={cx("hp-diff__card", row.lowered && "hp-diff__card--lowered")}>
            <h3 className="hp-diff__title-sm" id={`diff-${row.code}`}>
              {row.title}
              <span>{row.dim}</span>
            </h3>
            <div className="hp-diff__foot">
              <p className="hp-diff__text">{row.text}</p>
              <ScrambleButton variant="light" size="sm" href={route(row.learnMore.href)} label="Learn more" srContext={row.learnMore.context} className="hp-diff__btn" />
            </div>
          </div>
        </article>
      ))}
      <Notch src="notch-problem.svg" position="bl" />
    </section>
  );
}
