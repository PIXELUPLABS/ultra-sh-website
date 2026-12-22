import type { ReactNode } from "react";
import { cssVars } from "@/lib/utils/css-vars";
import { img } from "@/lib/utils/asset";

/** Share of the way along (0–1), to 4 places. */
const share = (v: number, min: number, max: number) => +((v - min) / (max - min)).toFixed(4);

export interface SteppedSliderProps {
  /** data-slider: how the page's effect finds it */
  name: string;
  label: string;
  ariaLabel: string;
  /** the scale marks above the ruler, each at its value */
  marks: { label: string; value: number }[];
  min: number;
  max: number;
  value: number;
  /** the figure beside the slider at `value` */
  output: string;
  /** the mark after the label (default: the drawn "i") */
  info?: ReactNode;
  /** the playhead's drawing (default: the light one, for cream sections) */
  playhead?: string;
}

/**
 * A stepped timeline slider: a ruler with the scale marks, a lime fill and a playhead. The drawn
 * playhead (--p) is driven by lib/effects/stepped-slider.ts; the native range input stays, invisible,
 * for keyboard and screen readers.
 */
export function SteppedSlider({ name, label, ariaLabel, marks, min, max, value, output, info, playhead = "playhead.svg" }: SteppedSliderProps) {
  return (
    <div className="slider" data-slider={name}>
      <p className="slider__label">
        <span>{label}</span>
        {info ?? (
          <i className="info" aria-hidden="true">
            i
          </i>
        )}
      </p>
      <div className="slider__row">
        <div className="slider__ctl" style={cssVars({ "--p": share(value, min, max) })}>
          <span className="slider__lbls" aria-hidden="true">
            {marks.map((mark) => (
              <i style={cssVars({ "--x": share(mark.value, min, max) })} key={mark.label}>
                {mark.label}
              </i>
            ))}
          </span>
          <span className="slider__ruler" aria-hidden="true"></span>
          <span className="slider__track" aria-hidden="true">
            <span className="slider__fill"></span>
          </span>
          <img className="slider__head" src={img(playhead)} alt="" loading="lazy" width={30} height={56} />
          <input type="range" min={min} max={max} step={1} defaultValue={value} aria-label={ariaLabel} />
        </div>
        <p className="slider__out">{output}</p>
      </div>
    </div>
  );
}
