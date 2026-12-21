import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { SITE_NAV_ACTIONS, SITE_NAV_LINKS } from "@/config/site";
import { FOOTER_COLUMNS, FOOTER_CTA } from "@/modules/home-v2/data";
import { BillingProvider } from "./components/billing";
import { UltraCcHdd, UltraCcHero, UltraCcNvme, UltraCcSecurity, UltraCcSupport } from "./components/sections";
import { UltraCcEffects } from "./ultra-cc-effects";

/** The Ultra.cc page: ultra.cc's apps-hosting plans, support and security, on the pricing page's grid, type and parts
    (its main carries .pv-page for the pricing page's buttons and nav cell). */
export function UltraCcPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav links={SITE_NAV_LINKS} actions={SITE_NAV_ACTIONS} logoHref="/" />
      {/* as on the home page, no paragraph fills in on scroll; the headlines rise and the labels decode */}
      <main id="top" className="inner-page hv-page pv-page uc-page" data-no-fill="">
        <UltraCcHero />
        <BillingProvider>
          <UltraCcHdd />
          <UltraCcNvme />
        </BillingProvider>
        <UltraCcSupport />
        <UltraCcSecurity />
        <CtaSection {...INNER_PAGE_CTA} eyebrow="" className="hv-cta" noFill />
        <UltraCcEffects />
      </main>
      <SiteFooter cta={FOOTER_CTA} columns={FOOTER_COLUMNS} className="hv-footer" />
    </>
  );
}
