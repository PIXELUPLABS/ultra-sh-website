import type { CSSProperties, ReactNode } from "react";

interface SplitHeadingProps {
  as?: "h1" | "h2";
  className: string;
  /** leading indent (the design's run of spaces); a width overrides the default 2.475em */
  indent?: boolean | CSSProperties["width"];
  children: ReactNode;
}

/** A headline whose words rise into view one by one as it scrolls in (data-split). */
export function SplitHeading({ as: Tag = "h2", className, indent, children }: SplitHeadingProps) {
  return (
    <Tag className={className} data-split="">
      {indent && <span className="ind" style={typeof indent === "boolean" ? undefined : { width: indent }}></span>}
      {children}
    </Tag>
  );
}
