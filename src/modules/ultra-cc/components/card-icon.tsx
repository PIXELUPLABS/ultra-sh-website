import type { ReactNode } from "react";
import type { Card } from "../data";

/*
 * A card's mark in the home page's hexagon style (public/assets/img/home-v2/proof-*.svg: a 28 × 31 hexagon, a 16px
 * line glyph inside), drawn in currentColor so it reads on cream and on black. On the card's hover the hexagon turns
 * 30° (from pointy-top to flat-top) and the mark darkens (styles/ultra-cc.css, .uc-card__icon).
 */
const GLYPHS: Record<Card["icon"], ReactNode> = {
  // an open book
  docs: <path d="M1.6 2.6h4.6c1 0 1.8.8 1.8 1.8v10c0-.8-.7-1.4-1.5-1.4H1.6zM14.4 2.6H9.8c-1 0-1.8.8-1.8 1.8v10c0-.8.7-1.4 1.5-1.4h4.9z" />,
  // a chat bubble with three dots
  community: (
    <>
      <path d="M1.6 2.8h12.8v8.4H7.4l-3.6 2.8v-2.8H1.6z" />
      <path d="M5 7h.01M8 7h.01M11 7h.01" strokeWidth={1.8} />
    </>
  ),
  // a ticket, its tear line dashed
  ticket: (
    <>
      <path d="M1.6 4h12.8v2.4a1.6 1.6 0 0 0 0 3.2V12H1.6V9.6a1.6 1.6 0 0 0 0-3.2z" />
      <path d="M10 4.4v7.2" strokeDasharray="1.2 1.4" />
    </>
  ),
  // a pulse line
  status: <path d="M1.2 8.4h3.2l2-5.2 3.2 9.6 2-4.4h3.2" />,
};

export function CardIcon({ icon }: { icon: Card["icon"] }) {
  return (
    <svg className="uc-card__icon" width={28} height={31} viewBox="0 0 28 31" fill="none" aria-hidden="true">
      <path className="uc-card__hex" d="M14.0031 0.699219L27.3031 8.34922V22.6492L14.0031 30.2992L0.703125 22.6492V8.34922L14.0031 0.699219Z" stroke="currentColor" strokeWidth={1.15} strokeLinejoin="round" />
      <g transform="translate(6 7.5)" stroke="currentColor" strokeWidth={1.33} strokeLinecap="round" strokeLinejoin="round">
        {GLYPHS[icon]}
      </g>
    </svg>
  );
}
