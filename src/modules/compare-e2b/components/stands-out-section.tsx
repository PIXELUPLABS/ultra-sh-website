import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { STANDS_OUT } from "../data/e2b";

/** 02 · Where Ultra stands out (cream): three reasons, each card with the home cards' node icon and glyph glow. */
export function StandsOutSection() {
  return (
    <section className="inner-section ve-light ve-out" aria-labelledby="ve-out-title">
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={STANDS_OUT.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{STANDS_OUT.text}</p>
          </>
        }
      >
        <SplitHeading id="ve-out-title" className="split-display ve-title" indent>
          Where Ultra stands
          <br />
          <span className="split-dim">out from the rest.</span>
        </SplitHeading>
      </SplitHead>
      <div className="ve-row ve-row--light">
        <div className="ve-lead">
          <p className="ve-mono" data-scramble-text="">{STANDS_OUT.label}</p>
        </div>
        <ul className="ve-out__cards" data-glyph-hover="#0a0a0a">
          {STANDS_OUT.cards.map((c) => (
            <li className="ve-out__card" key={c.title}>
              <img className="ve-node" src={img("home/node-light.svg")} alt="" width={25.32} height={25.32} />
              <div className="ve-out__copy">
                <h3 className="ve-out__title">{c.title}</h3>
                <p className="ve-out__text">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
