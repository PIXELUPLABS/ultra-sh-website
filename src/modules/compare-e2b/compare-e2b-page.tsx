import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_FOOTER_COLUMNS, SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { BreakdownSection } from "./components/breakdown-section";
import { ChooseSection } from "./components/choose-section";
import { CompaniesSection } from "./components/companies-section";
import { HeroSection } from "./components/hero-section";
import { PerformanceSection } from "./components/performance-section";
import { QuestionsSection } from "./components/questions-section";
import { ScenariosSection } from "./components/scenarios-section";
import { StandsOutSection } from "./components/stands-out-section";
import { CompareE2bEffects } from "./compare-e2b-effects";

/** /compare/e2b: Ultra and E2B side by side (Figma 2503:1140). */
export function CompareE2bPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      <main id="top" className="inner-page">
        <HeroSection />
        <StandsOutSection />
        <CompaniesSection />
        <BreakdownSection />
        <PerformanceSection />
        <ScenariosSection />
        <ChooseSection />
        <QuestionsSection />
        <CtaSection {...INNER_PAGE_CTA} />
        <CompareE2bEffects />
      </main>
      <SiteFooter cta={{ label: "Talk to us", href: "/contact" }} columns={SITE_FOOTER_COLUMNS} />
    </>
  );
}
