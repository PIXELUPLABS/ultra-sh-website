import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_FOOTER_COLUMNS, SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { ContactHeroSection } from "./components/hero/contact-hero-section";
import { LocationsSection } from "./components/locations/locations-section";
import { ContactEffects } from "./contact-effects";

export function ContactPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      <main id="top" className="inner-page">
        <ContactHeroSection />
        <LocationsSection />
        <CtaSection {...INNER_PAGE_CTA} />
        <ContactEffects />
      </main>
      <SiteFooter cta={{ label: "Talk to us", href: "#contact-form" }} columns={SITE_FOOTER_COLUMNS} />
    </>
  );
}
