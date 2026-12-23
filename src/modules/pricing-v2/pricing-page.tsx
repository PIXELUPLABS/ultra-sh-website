import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { FOOTER_COLUMNS, FOOTER_CTA } from "@/modules/home-v2/data";
import { Corner } from "@/modules/home-v2/components/corner";
import { PricingCompare, PricingHero, PricingSizes } from "./components/sections";
import { PricingEffects } from "./pricing-effects";

/** The pricing page, as drawn in the Figma "Pricing" frame (3279:4290), on the home page's grid, type and parts. */
export function PricingPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      {/* the text is simply there, on load and on scroll: no paragraph fills in, no headline rises, no label decodes */}
      <main id="top" className="inner-page hv-page pv-page pr-page" data-no-fill="" data-still-start="all">
        <PricingHero />
        <PricingCompare />
        <PricingSizes />
        <CtaSection {...INNER_PAGE_CTA} text="" button={{ label: "Connect a sandbox", href: "/pricing" }} className="hv-cta" noFill corner={<Corner position="tl" />} />
        <PricingEffects />
      </main>
      <SiteFooter cta={FOOTER_CTA} columns={FOOTER_COLUMNS} className="hv-footer" />
    </>
  );
}
