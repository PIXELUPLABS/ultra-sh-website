import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_FOOTER_COLUMNS, SITE_FOOTER_CTA, SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { BlogEffects } from "./blog-effects";
import { ArchiveSection } from "./components/archive/archive-section";
import { BlogHeroSection } from "./components/hero/blog-hero-section";

export function BlogPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      <main id="top" className="inner-page b-page">
        <BlogHeroSection />
        <ArchiveSection />
        <CtaSection {...INNER_PAGE_CTA} className="hv-cta" noFill />
        <BlogEffects />
      </main>
      <SiteFooter cta={SITE_FOOTER_CTA} columns={SITE_FOOTER_COLUMNS} />
    </>
  );
}
