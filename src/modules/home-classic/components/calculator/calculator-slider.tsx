import { SteppedSlider } from "@/components/ui/stepped-slider";
import type { SliderDef } from "../../data/calculator";
import { sliderOutput } from "../../lib/calculator-model";

/** One of the calculator's sliders: one stop per scale mark (lib/effects/stepped-slider.ts drives it). */
export function CalculatorSlider({ def, value }: { def: SliderDef; value: number }) {
  return (
    <SteppedSlider
      name={def.key}
      label={def.label}
      ariaLabel={def.ariaLabel}
      marks={def.marks.map((label, i) => ({ label, value: i }))}
      min={0}
      max={def.marks.length - 1}
      value={value}
      output={sliderOutput(def.key, value)}
    />
  );
}
