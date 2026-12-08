import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { QUESTIONS } from "../data/e2b";
import { FaqList } from "./faq-list";

/** 08 · Questions (cream): four short answers (the first open), then the other comparisons. */
export function QuestionsSection() {
  return (
    <section className="inner-section ve-light ve-questions" aria-labelledby="ve-questions-title">
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={QUESTIONS.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{QUESTIONS.text}</p>
          </>
        }
      >
        <SplitHeading id="ve-questions-title" className="split-display ve-title" indent>
          general Questions
          <br />
          <span className="split-dim">people ask.</span>
        </SplitHeading>
      </SplitHead>
      <FaqList items={QUESTIONS.items} />
      <div className="ve-row ve-row--light">
        <div className="ve-lead ve-lead--deep">
          <p className="ve-mono" data-scramble-text="">{QUESTIONS.moreLabel}</p>
        </div>
        <ul className="ve-more">
          {QUESTIONS.more.map((m) => (
            <li className="ve-more__card" key={m.title}>
              <div className="ve-more__copy">
                <h3 className="ve-more__title">{m.title}</h3>
                <p className="ve-more__text">{m.text}</p>
              </div>
              <img src={img("icon-arrow-up-right-dark.svg")} alt="" width={20} height={20} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
