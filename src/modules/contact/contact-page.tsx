import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { FOOTER_COLUMNS, FOOTER_CTA } from "@/modules/home-v2/data";
import { ContactHeroSection } from "./components/hero/contact-hero-section";
import { LocationsSection } from "./components/locations/locations-section";
import { ContactEffects } from "./contact-effects";

/** The contact page, on the home and pricing pages' scale, grid, type and parts (heads, buttons, CTA, footer). */
export function ContactPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      {/* on the home and pricing pages' grid and type: no paragraph fills in on scroll; the headlines rise and the
          labels decode */}
      <main id="top" className="inner-page hv-page ct-page" data-no-fill="">
        <ContactHeroSection />
        <LocationsSection />
        <CtaSection {...INNER_PAGE_CTA} eyebrow="" className="hv-cta" noFill />
        <ContactEffects />
      </main>
      <SiteFooter cta={FOOTER_CTA} columns={FOOTER_COLUMNS} className="hv-footer" />
    </>
  );
}
