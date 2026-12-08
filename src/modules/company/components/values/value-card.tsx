import type { CSSProperties } from "react";
import { img } from "@/lib/utils/asset";
import type { Value } from "../../data/values";

/** One promise: its number, an illustration (animated) with its labels, the title and a line. */
export function ValueCard({ value }: { value: Value }) {
  return (
    <article className="co-value">
      <div className="co-value__top">
        <div className="co-value__head">
          <span className="co-value__num">{value.number}</span>
          <img src={img("icon-arrow-up-right-white.svg")} alt="" width={20} height={20} />
        </div>
        <div className="co-value__media">
          {/* an animated illustration (lib/effects/iso-art.ts): loads as this image, then assembles in view */}
          <div className="iso-wrap" data-iso="">
            <img src={img(value.image)} alt="" width={322} height={268} loading="lazy" />
          </div>
          {value.tags.map((t) => (
            <span className="co-value__tag" key={t.text} style={{ "--tx": t.x, "--ty": t.y } as CSSProperties} aria-hidden="true">
              {t.text}
            </span>
          ))}
        </div>
      </div>
      <div className="co-value__copy">
        <h3 className="co-value__title">{value.title}</h3>
        <p className="co-value__text">{value.text}</p>
      </div>
    </article>
  );
}
