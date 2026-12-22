import type { ReactNode } from "react";
import { cx } from "@/lib/utils/cx";

/** A section's opening row: the eyebrow over the headline, and a short text in the right-hand column (Figma 3213:17627). */
/** `text` may be left out (the column stays, empty). `art`: a decorative layer drawn first in the headline's column (the contact hero's glyph pattern). */
export function SectionHead({ eyebrow, title, text, light, className, art }: { eyebrow?: ReactNode; title: ReactNode; text?: ReactNode; light?: boolean; className?: string; art?: ReactNode }) {
  return (
    <div className={cx("hv-head", light && "hv-head--light", className)}>
      <div className="hv-head__main">
        {art}
        {eyebrow}
        {title}
      </div>
      <div className="hv-head__side">
        {text && (
          <p className="hv-head__text" data-fadein="">
            {text}
          </p>
        )}
      </div>
    </div>
  );
}
