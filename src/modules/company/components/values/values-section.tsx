import { PatternArt } from "@/components/sections/pattern-art";
import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { NETWORK, VALUES, VALUES_COPY } from "../../data/values";
import { ValueCard } from "./value-card";

/** 03 · Values (black, between cream notches): the three promises, then the network. */
export function ValuesSection() {
  return (
    <section className="inner-section co-values" aria-labelledby="values-title">
      <Notch src="notch-problem.svg" position="tl" />
      <Notch src="notch-problem.svg" position="bl" />
      <SplitHead
        art={<PatternArt raise={8.4} />}
        lead={
          <>
            <Eyebrow label={VALUES_COPY.eyebrow} bracket="lime" />
            <p className="split-head__text">{VALUES_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="values-title" className="split-display co-title" indent>
          What you pay for
          <br />
          <span className="split-dim">is what you get.</span>
        </SplitHeading>
      </SplitHead>
      <div className="co-values__body">
        <div className="co-values__row">
          <div className="co-values__lead">
            <p className="co-mono-label">{VALUES_COPY.included}</p>
          </div>
          <div className="co-values__cards">
            {VALUES.map((v) => (
              <ValueCard key={v.number} value={v} />
            ))}
          </div>
        </div>
        <div className="co-net">
          <div className="co-values__lead co-net__lead">
            <p className="co-mono-label">{NETWORK.label}</p>
            <p className="co-net__cities">{NETWORK.cities}</p>
          </div>
          <div className="co-net__body">
            <div className="co-net__copy">
              <h3 className="co-net__title">{NETWORK.title}</h3>
              <p className="co-net__text">{NETWORK.text}</p>
            </div>
            <ScrambleButton variant="light" href={route(NETWORK.cta.href)} label={NETWORK.cta.label} className="co-btn" />
          </div>
          <div className="co-net__media">
            <div className="iso-wrap iso-wrap--net" data-iso="">
              <img src={img(NETWORK.image.src)} alt="" width={NETWORK.image.width} height={NETWORK.image.height} loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
