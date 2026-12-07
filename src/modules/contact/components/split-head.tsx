import type { ReactNode } from "react";

interface SplitHeadProps {
  /** left column: the eyebrow (and any short text pinned under it) */
  lead: ReactNode;
  /** right column: the headline */
  children: ReactNode;
  /** decorative layer behind the headline */
  art?: ReactNode;
}

/** A section's opening row: a narrow lead column beside a wide headline column, both framed in lines. */
export function SplitHead({ lead, children, art }: SplitHeadProps) {
  return (
    <div className="c-head">
      <div className="c-head__lead">{lead}</div>
      <div className="c-head__title">
        {art}
        {children}
      </div>
    </div>
  );
}
