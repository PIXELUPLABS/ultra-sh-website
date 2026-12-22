import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { PROVIDER_LINKS, PROVIDERS_COPY } from "../../data/providers";

/** 05 · One by one (cream): the providers with a detailed comparison, three to a row; hovered, a card's arrow turns. */
export function ProvidersSection() {
  return (
    <section className="hv-section cp-light cp-prov" aria-labelledby="prov-title">
      <SectionHead
        light
        className="cp-head cp-head--light"
        title={
          <SplitHeading id="prov-title" className="split-display hv-title" indent>
            Pick a provider, <span className="split-dim">see the</span>
            <br />
            <span className="split-dim">difference.</span>
          </SplitHeading>
        }
        text={PROVIDERS_COPY.text}
      />
      <div className="hv-row hv-row--light">
        <div className="cp-lead">
          <p className="cp-prov__count">
            <span>{PROVIDERS_COPY.label}</span>
            <span>{String(PROVIDER_LINKS.length).padStart(2, "0")}</span>
          </p>
          <p className="cp-text">{PROVIDERS_COPY.missing}</p>
        </div>
        <div className="cp-prov__wave-row">
          <ul className="cp-prov__grid">
            {PROVIDER_LINKS.map((p) => (
              <li className="cp-prov__card" key={p.title}>
                <div className="cp-prov__copy">
                  <h3 className="cp-prov__title">
                    <a className="cp-prov__link" href={route(p.href)}>
                      {p.title}
                    </a>
                  </h3>
                  <p className="cp-prov__text">{p.text}</p>
                </div>
                <img
                  src={img("icon-arrow-up-right-dark.svg")}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
