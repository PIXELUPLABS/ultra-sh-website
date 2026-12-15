import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_FOOTER_COLUMNS, SITE_FOOTER_CTA, SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { DifferenceSection } from "./components/difference/difference-section";
import { FeaturesSection } from "./components/features/features-section";
import { HeroSection } from "./components/hero/hero-section";
import { PerformanceSection } from "./components/performance/performance-section";
import { PricesSection } from "./components/prices/prices-section";
import { PricingSection } from "./components/pricing/pricing-section";
import { WhySection } from "./components/why/why-section";
import { HomeEffects } from "./home-effects";

/** The home page. The home page itself (/) leaves out Pricing and Why Ultra.sh for now; the /home-5…7 trials keep them. */
export function HomePage({ pricing = true, why = true }: { pricing?: boolean; why?: boolean } = {}) {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="#top" />
      <main id="top" className="inner-page">
        <HeroSection />
        <PerformanceSection />
        <DifferenceSection />
        <FeaturesSection />
        <PricesSection />
        {pricing && <PricingSection />}
        {why && <WhySection />}
        <CtaSection {...INNER_PAGE_CTA} />
        <HomeEffects />
      </main>
      <SiteFooter cta={SITE_FOOTER_CTA} columns={SITE_FOOTER_COLUMNS} />
    </>
  );
}
