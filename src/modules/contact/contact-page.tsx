import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { SITE_FOOTER_COLUMNS, SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { ContactHeroSection } from "./components/hero/contact-hero-section";
import { LocationsSection } from "./components/locations/locations-section";
import { ContactEffects } from "./contact-effects";
import { CTA } from "./data/cta";

export function ContactPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      <main id="top" className="c-page">
        <ContactHeroSection />
        <LocationsSection />
        <CtaSection {...CTA} />
        <ContactEffects />
      </main>
      <SiteFooter cta={{ label: "Talk to us", href: "#contact-form" }} columns={SITE_FOOTER_COLUMNS} />
    </>
  );
}
