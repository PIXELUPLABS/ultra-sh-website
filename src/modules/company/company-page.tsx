import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_FOOTER_COLUMNS, SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { CompanyEffects } from "./company-effects";
import { CompanyHeroSection } from "./components/hero/company-hero-section";
import { RegionsSection } from "./components/regions/regions-section";
import { TeamSection } from "./components/team/team-section";
import { ValuesSection } from "./components/values/values-section";

export function CompanyPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      <main id="top" className="inner-page">
        <CompanyHeroSection />
        <TeamSection />
        <ValuesSection />
        <RegionsSection />
        <CtaSection {...INNER_PAGE_CTA} />
        <CompanyEffects />
      </main>
      <SiteFooter cta={{ label: "Talk to us", href: "/contact" }} columns={SITE_FOOTER_COLUMNS} />
    </>
  );
}
