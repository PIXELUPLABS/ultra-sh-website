import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { FOOTER_COLUMNS, FOOTER_CTA } from "@/modules/home-v2/data";
import { CompanyEffects } from "./company-effects";
import { CompanyHeroSection } from "./components/hero/company-hero-section";
import { RegionsSection } from "./components/regions/regions-section";
import { TeamSection } from "./components/team/team-section";
import { ValuesSection } from "./components/values/values-section";

/** The company page, on the home, pricing, contact and compare pages' scale, grid, type and parts (heads, rows, buttons, CTA, footer). */
export function CompanyPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      {/* as on the home and pricing pages: no paragraph fills in on scroll; the headlines rise and the labels decode */}
      <main id="top" className="inner-page hv-page co-page" data-no-fill="">
        <CompanyHeroSection />
        <TeamSection />
        <ValuesSection />
        <RegionsSection />
        <CtaSection {...INNER_PAGE_CTA} eyebrow="" className="hv-cta" noFill />
        <CompanyEffects />
      </main>
      <SiteFooter cta={FOOTER_CTA} columns={FOOTER_COLUMNS} className="hv-footer" />
    </>
  );
}
