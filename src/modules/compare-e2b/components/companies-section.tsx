import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { cx } from "@/lib/utils/cx";
import { COMPANIES, PROFILES } from "../data/e2b";

/** 03 · The companies (black, between cream notches): the two providers' profiles side by side. */
export function CompaniesSection() {
  return (
    <section className="inner-section ve-dark ve-companies" aria-labelledby="ve-companies-title">
      <Notch src="notch-problem.svg" position="tl" />
      <SplitHead
        lead={
          <>
            <Eyebrow label={COMPANIES.eyebrow} bracket="lime" />
            <p className="split-head__text">{COMPANIES.text}</p>
          </>
        }
      >
        <SplitHeading id="ve-companies-title" className="split-display split-display--long ve-title" indent>
          Two clouds, compared
          <br />
          <span className="split-dim">side by side</span>
        </SplitHeading>
      </SplitHead>
      <div className="ve-row">
        <div className="ve-lead ve-lead--deep">
          <p className="ve-mono" data-scramble-text="">{COMPANIES.label}</p>
        </div>
        <div className="ve-pair">
          {PROFILES.map((p) => (
            <div className={cx("ve-profile", p.ours && "ve-profile--ours")} key={p.name}>
              <div className="ve-profile__head">
                <h3 className="ve-profile__name">{p.name}</h3>
                <p className="ve-profile__text">{p.text}</p>
              </div>
              <dl className="ve-profile__list">
                {p.rows.map(([label, value]) => (
                  <div className="ve-profile__row" key={label}>
                    <dt className="ve-mono">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
      <Notch src="notch-problem.svg" position="bl" />
    </section>
  );
}
