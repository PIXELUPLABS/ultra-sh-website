import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_FOOTER_COLUMNS, SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { CompareEffects } from "./compare-effects";
import { CalculatorSection } from "./components/calculator/calculator-section";
import { CapabilitiesSection } from "./components/capabilities/capabilities-section";
import { CompareHeroSection } from "./components/hero/compare-hero-section";
import { PerformanceSection } from "./components/performance/performance-section";
import { ProvidersSection } from "./components/providers/providers-section";

export function ComparePage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      <main id="top" className="inner-page">
        <CompareHeroSection />
        <PerformanceSection />
        <CalculatorSection />
        <CapabilitiesSection />
        <ProvidersSection />
        <CtaSection {...INNER_PAGE_CTA} />
        <CompareEffects />
      </main>
      <SiteFooter cta={{ label: "Talk to us", href: "/contact" }} columns={SITE_FOOTER_COLUMNS} />
    </>
  );
}
