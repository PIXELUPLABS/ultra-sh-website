import type { ReactNode } from "react";
import { cx } from "@/lib/utils/cx";

interface LightSectionHeadProps {
  eyebrow: ReactNode;
  /** headline set to the right of its column */
  alignRight?: boolean;
  children: ReactNode;
}

/** Header row of a cream band (CPU performance, calculator): the label column, then the headline. */
export function LightSectionHead({ eyebrow, alignRight, children }: LightSectionHeadProps) {
  return (
    <div className="lsec__head">
      <div className="lsec__label">{eyebrow}</div>
      <div className={cx("lsec__heading", alignRight && "lsec__heading--right")}>{children}</div>
    </div>
  );
}
