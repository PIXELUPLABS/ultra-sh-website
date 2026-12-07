import { cssVars } from "@/lib/utils/css-vars";
import { img } from "@/lib/utils/asset";
import type { SliderDef } from "../../data/calculator";
import { sliderOutput } from "../../lib/calculator-model";

/** Share of the way along (0–1), to 4 places. */
const share = (i: number, last: number) => +(i / last).toFixed(4);

/**
 * A stepped timeline slider: a ruler with the scale marks, a lime fill and a playhead. The drawn
 * playhead (--p) is driven by effects/calculator; the native range input stays, invisible, for keyboard
 * and screen readers.
 */
export function CalculatorSlider({ def, value }: { def: SliderDef; value: number }) {
  const max = def.marks.length - 1;
  return (
    <div className="slider" data-slider={def.key}>
      <p className="slider__label">
        <span>{def.label}</span>
        <i className="info" aria-hidden="true">
          i
        </i>
      </p>
      <div className="slider__row">
        <div className="slider__ctl" style={cssVars({ "--p": share(value, max) })}>
          <span className="slider__lbls" aria-hidden="true">
            {def.marks.map((mark, i) => (
              <i style={cssVars({ "--x": share(i, max) })} key={mark}>
                {mark}
              </i>
            ))}
          </span>
          <span className="slider__ruler" aria-hidden="true"></span>
          <span className="slider__track" aria-hidden="true">
            <span className="slider__fill"></span>
          </span>
          <img className="slider__head" src={img("playhead.svg")} alt="" loading="lazy" width={30} height={56} />
          <input type="range" min={0} max={max} step={1} defaultValue={value} aria-label={def.ariaLabel} />
        </div>
        <p className="slider__out">{sliderOutput(def.key, value)}</p>
      </div>
    </div>
  );
}
