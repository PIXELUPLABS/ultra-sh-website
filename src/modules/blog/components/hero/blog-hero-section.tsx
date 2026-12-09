import { Notch } from "@/components/ui/notch";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PatternArt } from "@/components/sections/pattern-art";
import { SplitHead } from "@/components/sections/split-head";
import { SplitHeading } from "@/components/ui/split-heading";
import { HERO_COPY } from "../../data/blog-copy";
import { FeaturedPost } from "./featured-post";

/** 01 · Blog: the headline, then the featured post; a cream notch leads into the archive below. */
export function BlogHeroSection() {
  return (
    <section className="inner-section b-hero" aria-labelledby="blog-title">
      <SplitHead
        art={<PatternArt live color="#D0EF0E" />}
        lead={
          <>
            <Eyebrow label={HERO_COPY.eyebrow} bracket="lime" />
            <p className="split-head__text">{HERO_COPY.text}</p>
          </>
        }
      >
        <SplitHeading as="h1" id="blog-title" className="split-display b-hero__title" indent>
          Field notes from
          <br />
          <span className="split-dim">the fastest cloud.</span>
        </SplitHeading>
      </SplitHead>
      <FeaturedPost />
      <Notch src="notch-problem.svg" position="bl" />
    </section>
  );
}
