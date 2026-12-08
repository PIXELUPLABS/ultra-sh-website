import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { BALANCE_COPY, BALANCE_FACTS } from "../../data/pricing";

/** 05 · Past the plan (black, under a cream notch): the balance beside running, paused and start prices. */
export function BalanceSection() {
  return (
    <section
      className="inner-section pr-balance"
      aria-labelledby="balance-title"
    >
      <Notch src="notch-problem.svg" position="tl" />
      <SplitHead
        lead={
          <>
            <Eyebrow label={BALANCE_COPY.eyebrow} bracket="lime" />
            <p className="split-head__text">{BALANCE_COPY.text}</p>
          </>
        }
      >
        <SplitHeading
          id="balance-title"
          className="split-display pr-title"
          indent
        >
          One powerful sandbox,{" "}
          <span className="split-dim split-dim--grey">six flexible plans</span>
        </SplitHeading>
      </SplitHead>
      <div className="pr-balance__row">
        <div className="pr-balance__lead">
          <p className="pr-mono">{BALANCE_COPY.label}</p>
          <p className="pr-text">{BALANCE_COPY.aside}</p>
        </div>
        {/* the facts: each with the home cards' node icon, and the home pricing plans' glyph glow on hover */}
        <div className="pr-balance__facts" data-glyph-hover="#ffffff">
          {BALANCE_FACTS.map((f) => (
            <div className="pr-fact" key={f.label} data-fact="">
              <p className="pr-mono pr-fact__label">
                <img
                  src={img("home/node-dark.svg")}
                  alt=""
                  width={25.32}
                  height={25.32}
                />
                {f.label}
              </p>
              <div className="pr-fact__body">
                <p className="pr-fact__figure">
                  <b data-fact-figure="">{f.figure}</b>
                  <span>{f.unit}</span>
                </p>
                <p className="pr-text">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="pr-balance__tail" aria-hidden="true"></div>
    </section>
  );
}
