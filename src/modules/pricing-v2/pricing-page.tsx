import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { FOOTER_COLUMNS, FOOTER_CTA } from "@/modules/home-v2/data";
import { PricingBalance, PricingCompare, PricingHero, PricingPlans, PricingSizes } from "./components/sections";
import { PricingEffects } from "./pricing-effects";

/** The pricing page, as drawn in the Figma "Pricing" frame (3279:4290), on the home page's grid, type and parts. */
export function PricingPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      {/* as on the home page, no paragraph fills in on scroll; the headlines rise and the labels decode */}
      <main id="top" className="inner-page hv-page pv-page" data-no-fill="">
        <PricingHero />
        <PricingPlans />
        <PricingCompare />
        <PricingSizes />
        <PricingBalance />
        <CtaSection {...INNER_PAGE_CTA} eyebrow="" button={{ label: "Connect a sandbox", href: "/pricing" }} className="hv-cta" noFill />
        <PricingEffects />
      </main>
      <SiteFooter cta={FOOTER_CTA} columns={FOOTER_COLUMNS} className="hv-footer" />
    </>
  );
}
