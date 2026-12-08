import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { SITE_NAV_LINKS } from "@/config/site";
import { route } from "@/lib/utils/route";
import { SIZES, SIZES_COPY } from "../../data/pricing";

const DOCS = SITE_NAV_LINKS.find((l) => l.label === "Docs")?.href ?? "/";

/** 04 · Sandbox sizes (cream): billing facts and a note beside the four sizes' prices. */
export function SizesSection() {
  return (
    <section className="inner-section pr-light pr-sizes" aria-labelledby="sizes-title">
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={SIZES_COPY.eyebrow} bracket="olive" dark plain />
            <p className="split-head__text">{SIZES_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="sizes-title" className="split-display pr-title" indent>
          Four sandbox sizes, <span className="split-dim pr-dim">each with clear pricing.</span>
        </SplitHeading>
      </SplitHead>
      <div className="pr-sizes__body">
        <div className="pr-sizes__lead">
          <p className="pr-sizes__facts">
            {SIZES_COPY.facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </p>
          <div className="pr-sizes__foot">
            <p className="pr-text pr-text--ink">{SIZES_COPY.note}</p>
            <ScrambleButton variant="ink" href={route(DOCS)} label={SIZES_COPY.button} className="pr-btn" />
          </div>
        </div>
        <div className="pr-sizes__content">
          <table className="pr-sizes__table">
            <thead>
              <tr>
                {SIZES_COPY.head.map((h) => (
                  <th scope="col" key={h}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIZES.map((s) => (
                <tr key={s[0]}>
                  {s.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
