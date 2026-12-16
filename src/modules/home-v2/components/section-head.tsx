import type { ReactNode } from "react";
import { cx } from "@/lib/utils/cx";

/** A section's opening row: the eyebrow over the headline, and a short text in the right-hand column (Figma 3213:17627). */
export function SectionHead({ eyebrow, title, text, light, className }: { eyebrow?: ReactNode; title: ReactNode; text: string; light?: boolean; className?: string }) {
  return (
    <div className={cx("hv-head", light && "hv-head--light", className)}>
      <div className="hv-head__main">
        {eyebrow}
        {title}
      </div>
      <div className="hv-head__side">
        <p className="hv-head__text" data-fadein="">
          {text}
        </p>
      </div>
    </div>
  );
}
