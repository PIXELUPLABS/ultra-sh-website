import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { FOOTER_COLUMNS, FOOTER_CTA } from "@/modules/home-v2/data";
import { CompareEffects } from "./compare-effects";
import { CalculatorSection } from "./components/calculator/calculator-section";
import { CapabilitiesSection } from "./components/capabilities/capabilities-section";
import { CompareHeroSection } from "./components/hero/compare-hero-section";
import { PerformanceSection } from "./components/performance/performance-section";
import { ProvidersSection } from "./components/providers/providers-section";

/** The compare page, on the home, pricing and contact pages' scale, grid, type and parts (heads, rows, buttons, CTA, footer). */
export function ComparePage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      {/* as on the pricing page: no paragraph fills in on scroll, and no text rises or decodes in ([data-still-start]) */}
      <main id="top" className="inner-page hv-page cp-page" data-no-fill="" data-still-start="all">
        <CompareHeroSection />
        <PerformanceSection />
        <CalculatorSection />
        <CapabilitiesSection />
        <ProvidersSection />
        <CtaSection {...INNER_PAGE_CTA} cell={2.64} className="hv-cta" noFill />
        <CompareEffects />
      </main>
      <SiteFooter cta={FOOTER_CTA} columns={FOOTER_COLUMNS} className="hv-footer" />
    </>
  );
}
