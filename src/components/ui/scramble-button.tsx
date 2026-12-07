import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/utils/cx";

type Variant = "light" | "dark" | "ink" | "lime" | "black";

interface BaseProps {
  label: string;
  /** light: white outline on black · dark: black on lime · ink: black outline on cream · lime: filled lime, dark label · black: filled black, white outline (on cream) */
  variant: Variant;
  size?: "md" | "sm";
  /** fades up as it scrolls into view */
  reveal?: boolean;
  /** read out by screen readers after the label, when the label alone ("Learn more") doesn't say where it goes */
  srContext?: string;
  className?: string;
}

type LinkProps = BaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & { href: string };
type ActionProps = BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };

/**
 * The site's button: a lime wipe fills it on hover, the label scrambles (data-scramble-hover) and the
 * icon's two squares swap. A link when given `href`, otherwise a <button>.
 */
export function ScrambleButton(props: LinkProps | ActionProps) {
  const { label, variant, size = "md", reveal, srContext, className, ...rest } = props;
  const classes = cx("btn", `btn--${variant}`, size === "sm" && "btn--sm", className);
  const shared = { className: classes, "data-scramble-hover": "", ...(reveal ? { "data-reveal": "" } : {}) };
  const inner = (
    <>
      <span className="btn__fill"></span>
      <span className="btn__label" data-scramble-hover-text="">
        {label}
      </span>
      {srContext && <span className="sr-only"> {srContext}</span>}
      <span className="btn__icon">
        <i></i>
        <i></i>
      </span>
    </>
  );
  if (rest.href !== undefined) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} {...shared}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} {...shared}>
      {inner}
    </button>
  );
}
