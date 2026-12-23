import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { CompareSection } from "./components/compare-section";
import { Corner } from "./components/corner";
import { FeaturesSection } from "./components/features-section";
import { HeroSection } from "./components/hero-section";
import { PerformanceSection } from "./components/performance-section";
import { ANNOUNCEMENT, CLOSE, FOOTER_COLUMNS, FOOTER_CTA } from "./data";
import { HomeEffects } from "./home-effects";

/** The home page, as drawn in the Figma "LP V2" frame (3549:207). */
export function HomePage() {
  return (
    <>
      <AnnouncementBar announcement={ANNOUNCEMENT} />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="#top" />
      {/* no paragraph fills in on scroll on this page (lib/effects/text-reveals.ts skips [data-no-fill]); the
          headlines still rise and the labels still decode as they scroll in, but the text on screen as the page opens
          or reloads is simply there ([data-still-start]) */}
      <main id="top" className="inner-page hv-page hv-home" data-no-fill="" data-still-start="">
        <HeroSection />
        <PerformanceSection />
        <FeaturesSection />
        <CompareSection />
        <CtaSection
          {...INNER_PAGE_CTA}
          eyebrow=""
          text={CLOSE.text}
          button={CLOSE.primary}
          secondary={CLOSE.secondary}
          className="hv-cta"
          noFill
          corner={<Corner position="tl" />}
        />
        <HomeEffects />
      </main>
      <SiteFooter cta={FOOTER_CTA} columns={FOOTER_COLUMNS} className="hv-footer" />
    </>
  );
}
