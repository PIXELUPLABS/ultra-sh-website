import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_FOOTER_COLUMNS, SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { BalanceSection } from "./components/balance/balance-section";
import { CompareSection } from "./components/compare/compare-section";
import { PricingHeroSection } from "./components/hero/pricing-hero-section";
import { PlansSection } from "./components/plans/plans-section";
import { SizesSection } from "./components/sizes/sizes-section";
import { PricingEffects } from "./pricing-effects";

export function PricingPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      <main id="top" className="inner-page">
        <PricingHeroSection />
        <PlansSection />
        <CompareSection />
        <SizesSection />
        <BalanceSection />
        <CtaSection {...INNER_PAGE_CTA} />
        <PricingEffects />
      </main>
      <SiteFooter cta={{ label: "Talk to us", href: "/contact" }} columns={SITE_FOOTER_COLUMNS} />
    </>
  );
}
