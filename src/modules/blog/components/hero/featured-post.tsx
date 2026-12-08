import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { img } from "@/lib/utils/asset";
import { FEATURED } from "../../data/featured";

/**
 * The featured post: its details beside a large illustration and the opening lines. There are no article
 * pages yet, so "Read article" is shown but marked unavailable.
 */
export function FeaturedPost() {
  return (
    <article className="b-feat" aria-labelledby="featured-title">
      <div className="b-feat__lead">
        <Eyebrow label={FEATURED.eyebrow} bracket="lime" />
        <dl className="b-feat__meta">
          {FEATURED.meta.map((m) => (
            <div className="b-feat__row" key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="b-feat__media">
        {/* the largest image on first view: fetched first; 1x screens get the 1x export. The same art as an
            SVG in named parts replaces it, with no reveal, to play and show its callouts and shift its nodes on hover (lib/effects/iso-art.ts,
            styles/sections/featured-art.css) */}
        <div className="iso-wrap iso-wrap--featured" data-iso="" data-iso-still="" data-iso-src={img(FEATURED.image.svg)}>
          <img
            src={img(FEATURED.image.src)}
            srcSet={`${img(FEATURED.image.src1x)} 696w, ${img(FEATURED.image.src)} 1392w`}
            sizes="(max-width: 900px) 100vw, 48.33vw"
            alt=""
            width={FEATURED.image.width}
            height={FEATURED.image.height}
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="b-feat__body">
        <div className="b-feat__copy">
          <h2 className="b-feat__title" id="featured-title">
            {FEATURED.title}
          </h2>
          <p className="b-feat__text">{FEATURED.summary}</p>
        </div>
        <ScrambleButton variant="light" label={FEATURED.cta} className="b-feat__cta" aria-disabled="true" title="Coming soon" />
      </div>
    </article>
  );
}
