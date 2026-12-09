import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { PROVIDER_LINKS, PROVIDERS_COPY } from "../../data/providers";

/** 05 · One by one (cream): the providers with a detailed comparison, three to a row; a lime wave rises in the hovered card (lib/effects/card-wave.ts). */
export function ProvidersSection() {
  return (
    <section
      className="inner-section cp-light cp-prov"
      aria-labelledby="prov-title"
    >
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={PROVIDERS_COPY.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{PROVIDERS_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="prov-title" className="split-display cp-title" indent>
          Pick a provider,{" "}
          <span className="split-dim">see the difference.</span>
        </SplitHeading>
      </SplitHead>
      <div className="cp-row">
        <div className="cp-lead">
          <p className="cp-prov__count">
            <span>{PROVIDERS_COPY.label}</span>
            <span>{String(PROVIDER_LINKS.length).padStart(2, "0")}</span>
          </p>
          <p className="cp-text" data-fill-with=".cp-row">
            {PROVIDERS_COPY.missing}
          </p>
        </div>
        <div className="cp-prov__wave-row">
          <ul className="cp-prov__grid">
            {PROVIDER_LINKS.map((p) => (
              <li className="cp-prov__card" key={p.title}>
                <div className="cp-prov__copy">
                  <h3 className="cp-prov__title">
                    {p.href ? (
                      <a className="cp-prov__link" href={route(p.href)}>
                        {p.title}
                      </a>
                    ) : (
                      p.title
                    )}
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
