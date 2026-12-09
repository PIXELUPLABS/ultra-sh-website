import type { ReactNode } from "react";
import { cx } from "@/lib/utils/cx";

interface SplitHeadProps {
  /** left column: the eyebrow (and any short text pinned under it) */
  lead: ReactNode;
  /** right column: the headline */
  children: ReactNode;
  /** decorative layer behind the headline */
  art?: ReactNode;
  /** on a cream section: dark text and lines */
  light?: boolean;
  /** the lead column on the right, after the headline (the pricing hero) */
  leadEnd?: boolean;
}

/** An inner page section's opening row: a narrow lead column beside a wide headline column, framed in lines. */
export function SplitHead({ lead, children, art, light, leadEnd }: SplitHeadProps) {
  const leadCol = <div className="split-head__lead">{lead}</div>;
  return (
    <div className={cx("split-head", light && "split-head--light", leadEnd && "split-head--lead-end")}>
      {!leadEnd && leadCol}
      <div className="split-head__title">
        {art}
        {children}
      </div>
      {leadEnd && leadCol}
    </div>
  );
}
