import type { CSSProperties, ReactNode } from "react";

interface SplitHeadingProps {
  /** "p" for display text that isn't the page's heading */
  as?: "h1" | "h2" | "p";
  id?: string;
  className: string;
  /** leading indent (the design's run of spaces); a width overrides the default 2.475em */
  indent?: boolean | CSSProperties["width"];
  children: ReactNode;
}

/** A headline whose words rise into view one by one as it scrolls in (data-split). */
export function SplitHeading({ as: Tag = "h2", id, className, indent, children }: SplitHeadingProps) {
  return (
    <Tag id={id} className={className} data-split="">
      {indent && <span className="ind" style={typeof indent === "boolean" ? undefined : { width: indent }}></span>}
      {children}
    </Tag>
  );
}
