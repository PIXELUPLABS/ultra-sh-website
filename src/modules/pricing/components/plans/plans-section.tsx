import { Notch } from "@/components/ui/notch";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SITE_NAV_ACTIONS } from "@/config/site";
import { route } from "@/lib/utils/route";
import { cx } from "@/lib/utils/cx";
import { PLANS, PLANS_COPY, PRO } from "../../data/pricing";

/** 02 · Plans: a note beside the three plans (Starter, Essentials, Pro with its tiers); a cream notch below. */
export function PlansSection() {
  const href = route(SITE_NAV_ACTIONS.primary.href);
  return (
    <section className="inner-section pr-plans" id="plans" aria-label="Plans">
      <div className="pr-plans__frame">
        <div className="pr-plans__lead">
          <p className="pr-mono">{PLANS_COPY.label}</p>
          <p className="pr-text">{PLANS_COPY.text}</p>
        </div>
        <div className="pr-plans__list">
          {PLANS.map((p) => (
            <article className={cx("pr-plan", p.featured && "pr-plan--featured")} key={p.name} data-plan="">
              <div className="pr-plan__top">
                <div className="pr-plan__head">
                  <h2 className="pr-plan__name">{p.name}</h2>
                  <p className="pr-plan__price">
                    <b data-plan-price="">{p.price}</b>
                    <span>{PLANS_COPY.per}</span>
                  </p>
                </div>
                <dl className="pr-plan__rows">
                  {p.rows.map((r) => (
                    <div className="pr-plan__row" key={r.label}>
                      <dt>{r.label}</dt>
                      <dd className={cx(r.none && "is-none")}>{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <ScrambleButton variant={p.button.primary ? "lime" : "light"} href={href} label={p.button.label} className="pr-btn" />
            </article>
          ))}
          <article className="pr-plan pr-plan--pro" data-plan="">
            <div className="pr-plan__top">
              <div className="pr-plan__head">
                <h2 className="pr-plan__name">{PRO.name}</h2>
                <p className="pr-plan__price">
                  <b data-plan-price="">{PRO.price}</b>
                  <span>{PLANS_COPY.per}</span>
                </p>
              </div>
              <table className="pr-tiers">
                <colgroup>
                  <col className="pr-tiers__col" />
                  <col className="pr-tiers__col" />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    {PRO.head.map((h) => (
                      <th scope="col" key={h}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PRO.tiers.map((t) => (
                    <tr key={t[0]}>
                      {t.map((c, i) => (
                        <td key={i}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ScrambleButton variant="light" href={href} label={PRO.button.label} className="pr-btn" />
          </article>
        </div>
      </div>
      <Notch src="notch-problem.svg" position="bl" />
    </section>
  );
}
