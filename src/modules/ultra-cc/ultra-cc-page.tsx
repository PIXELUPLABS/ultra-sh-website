import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CtaSection } from "@/components/sections/cta/cta-section";
import { INNER_PAGE_CTA } from "@/components/sections/cta/inner-page-cta";
import { BillingProvider } from "./components/billing";
import { UltraCcLogo } from "./components/logo";
import { UltraCcApps, UltraCcFaq, UltraCcHero, UltraCcNvme, UltraCcPlans, UltraCcSupport, UltraCcVps } from "./components/sections";
import { CLOSE, UC_ANNOUNCEMENT, UC_FOOTER, UC_MENU, UC_NAV_ACTIONS, UC_NAV_LINKS } from "./data";
import { UltraCcEffects } from "./ultra-cc-effects";

/** Ultra.cc's logo in the nav; it goes to the top of this page, as on ultra.cc it goes to its home page */
const UC_BRAND = { name: "Ultra.cc", bar: <UltraCcLogo id="uc-logo-bar" />, menu: <UltraCcLogo id="uc-logo-menu" /> };

/** The Ultra.cc page (copy: data.ts), on the pricing page's grid, type and parts (its main carries .pv-page for the
    pricing page's buttons and nav cell), with Ultra.cc's own announcement, logo, nav links and footer. */
export function UltraCcPage() {
  return (
    <>
      <AnnouncementBar announcement={UC_ANNOUNCEMENT} />
      <SiteNav links={UC_NAV_LINKS} actions={UC_NAV_ACTIONS} menu={UC_MENU} logoHref="#top" brand={UC_BRAND} />
      {/* as on the home page, no paragraph fills in on scroll; the headlines rise and the labels decode */}
      <main id="top" className="inner-page hv-page pv-page uc-page" data-no-fill="">
        <UltraCcHero />
        <BillingProvider>
          <UltraCcPlans />
          <UltraCcNvme />
        </BillingProvider>
        <UltraCcApps />
        <UltraCcVps />
        <UltraCcSupport />
        <UltraCcFaq />
        <CtaSection
          {...INNER_PAGE_CTA}
          eyebrow=""
          title={
            <>
              {CLOSE.title[0]}
              <br />
              <span className="cta__dim">{CLOSE.title[1]}</span>
            </>
          }
          text={CLOSE.text}
          button={CLOSE.primary}
          secondary={CLOSE.secondary}
          className="hv-cta"
          noFill
        />
        <UltraCcEffects />
      </main>
      <SiteFooter title={UC_FOOTER.title} cta={null} groups={UC_FOOTER.groups} legal={UC_FOOTER.legal} className="hv-footer uc-footer" />
    </>
  );
}
