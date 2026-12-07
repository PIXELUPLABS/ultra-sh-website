import type { ReactNode } from "react";
import { cx } from "@/lib/utils/cx";

interface SectionHeaderProps {
  eyebrow: ReactNode;
  /** cream section: lighter divider when the header stacks */
  light?: boolean;
  children: ReactNode;
}

/** Section header row: the eyebrow in the left column, the big headline beside it. */
export function SectionHeader({ eyebrow, light, children }: SectionHeaderProps) {
  return (
    <header className={cx("sec-head", light && "sec-head--light")}>
      <div className="sec-head__lead">{eyebrow}</div>
      <div className="sec-head__title">{children}</div>
    </header>
  );
}
