import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { CHOOSE } from "../data/e2b";

/** 07 · Our take (black, over a cream notch): when to use which. */
export function ChooseSection() {
  return (
    <section className="inner-section ve-dark ve-choose" aria-labelledby="ve-choose-title">
      <SplitHead
        lead={
          <>
            <Eyebrow label={CHOOSE.eyebrow} bracket="lime" />
            <p className="split-head__text">{CHOOSE.text}</p>
          </>
        }
      >
        <SplitHeading id="ve-choose-title" className="split-display ve-title" indent>
          Which one of these
          <br />
          <span className="split-dim">should you use?</span>
        </SplitHeading>
      </SplitHead>
      <div className="ve-row">
        <div className="ve-lead ve-lead--deep">
          <p className="ve-mono" data-scramble-text="">{CHOOSE.label}</p>
        </div>
        <div className="ve-pair">
          {CHOOSE.picks.map((p) => (
            <div className={cx("ve-pick", p.ours && "ve-pick--ours")} key={p.title} data-card="">
              <h3 className="ve-pick__title">
                <span data-figure="">{p.title}</span>
              </h3>
              <ul className="ve-pick__list">
                {p.points.map((t) => (
                  <li key={t}>
                    <img src={img(p.ours ? "compare/check-box-lime.svg" : "compare/check-box-dark.svg")} alt="" width={20} height={20} loading="lazy" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <Notch src="notch-problem.svg" position="bl" />
    </section>
  );
}
