import type { ReactNode } from "react";
import { BleedImage } from "@/components/ui/bleed-image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { GlyphField } from "@/components/ui/glyph-field";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { route } from "@/lib/utils/route";
import { CtaOverlays } from "./cta-overlays";

/** One layer of the static artwork (the fallback when the live field can't run). */
export interface CtaArtLayer {
  /** image file in public/assets/img; omitted for the plain dimming layer */
  src?: string;
  /** cta__img1 / cta__img2 / cta__img3: how the image sits in the frame */
  className?: string;
  /** show the text as it is (no scroll fill) */
  noFill?: boolean;
}

interface CtaSectionProps {
  eyebrow?: string;
  text?: string;
  title?: ReactNode;
  /** leading indent on the headline's first line */
  titleIndent?: boolean;
  button?: { label: string; href: string };
  /** a second, outlined button beside it */
  secondary?: { label: string; href: string };
  /** "home": headline at the bottom of the art column; "wide": a wider headline column, centred, with the
      grid running to the page's right edge (inner pages) */
  layout?: "home" | "wide";
  art?: CtaArtLayer[];
  /** a page's own class on the section, for its adjustments */
  className?: string;
  /** show the text as it is (no scroll fill) */
  noFill?: boolean;
  /** the live field's glyph cell on desktop, in rem */
  cell?: number;
  /** drawn last, over the frame (the home page's cream corner) */
  corner?: ReactNode;
}

const HOME_ART: CtaArtLayer[] = [
  { src: "cta-bg-1.webp", className: "cta__img1" },
  {},
  { src: "cta-bg-2.webp", className: "cta__img2" },
  { src: "cta-bg-3.webp", className: "cta__img3" },
];

/** Closing call to action, its black sheet sliding up off the footer. */
export function CtaSection({
  eyebrow = "Get started",
  text = "Tell us what you’re running and we’ll point you to the right plan.",
  title = (
    <>
      Build on an<br />
      industrial-grade<br />
      cloud.
    </>
  ),
  titleIndent,
  button = { label: "Choose your plan", href: "#pricing" },
  secondary,
  layout = "home",
  art = HOME_ART,
  className,
  noFill,
  cell = 2.2,
  corner,
}: CtaSectionProps) {
  return (
    <section className={cx("cta", layout === "wide" && "cta--wide", className)} id="get-started" data-no-fill={noFill ? "" : undefined}>
      <div className="cta__grid">
        {/* static artwork: the fallback when the live field below can't run (no WebGL2) */}
        <div className="cta__bg" aria-hidden="true">
          {art.map((layer, i) => (
            <div className={cx("cta__layer", !layer.src && "cta__dim")} key={i}>
              {layer.src && <img className={layer.className} src={img(layer.src)} alt="" loading="lazy" />}
            </div>
          ))}
          <CtaOverlays />
        </div>
        <div className="cta__top">
          <div className="cta__lead">
            {eyebrow && <Eyebrow label={eyebrow} bracket="lime" />}
            {text && (
              <p className="cta__text" data-reveal="">
                {text}
              </p>
            )}
          </div>
        </div>
        <div className="cta__bottom">
          <div className="cta__action">
            <SplitHeading className="cta__title" indent={titleIndent}>
              {title}
            </SplitHeading>
            {secondary ? (
              <div className="cta__btns">
                <ScrambleButton variant="lime" href={route(button.href)} label={button.label} reveal />
                <ScrambleButton variant="light" href={route(secondary.href)} label={secondary.label} reveal />
              </div>
            ) : (
              <ScrambleButton variant="light" href={route(button.href)} label={button.label} reveal />
            )}
          </div>
        </div>
      </div>
      {/* live glyph field: covers the CTA's art area and runs on through the black notch below it,
          clipped to that combined outline; the shade / fade / glow overlays travel with it */}
      <div className="cta__field" aria-hidden="true" data-glyph-host="">
        {/* glyph cells 2.2rem (22px at 1440) unless the page sets its own, a little smaller on tablets and phones */}
        <GlyphField cell={cell} cellTablet={1.8} cellPhone={1.6} exactCell color="#D0EF0E" interactive={false} />
        <CtaOverlays />
      </div>
      {/* the footer's top notch rides on the bottom edge of this black sheet */}
      <div className="cta__notch" aria-hidden="true">
        <span className="cta__notch-a">
          <BleedImage src={img("notch-footer-a.svg")} inset="-0.52% -0.13% -0.52% 0" loading="lazy" />
        </span>
        <span className="cta__notch-b">
          <BleedImage src={img("notch-footer-b.svg")} inset="-0.52% -0.13%" loading="lazy" />
        </span>
      </div>
      {corner}
    </section>
  );
}
