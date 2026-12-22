import { Notch } from "@/components/ui/notch";
import { cx } from "@/lib/utils/cx";

/**
 * A cream corner of the pricing section reaching into the black one above it (bl: at that section's bottom-left) or
 * below it (tl: top-left), with its band out to the window's left edge: it slides in from the left as it comes into
 * view (effects.ts: initNotchSlide).
 */
export function Corner({ position }: { position: "bl" | "tl" }) {
  return (
    <div className={cx("hv-corner", `hv-corner--${position}`)} data-notch-slide="" aria-hidden="true">
      <Notch src="notch-problem.svg" position={position} />
    </div>
  );
}
