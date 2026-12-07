import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { FOOTER_COLUMNS, site } from "@/config/site";
import { img } from "@/lib/utils/asset";
import { FooterLink } from "./footer-link";

/** Lime footer, sticky under the page: the content above slides up off it like a sheet. */
export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__main" data-footer="">
        <div className="footer__box">
          <div className="footer__brand">
            <div className="footer__brand-top">
              <SplitHeading className="display display--dark footer__title" indent>
                STRONGEST FOUNDATION
              </SplitHeading>
              <div className="footer__btn-wrap">
                <ScrambleButton variant="dark" href={`mailto:${site.contactEmail}`} label="Get in touch" />
              </div>
            </div>
            <img className="footer__logo" src={img("footer-logo.svg")} alt={site.name} loading="lazy" width={268} height={260} data-footer-logo="" />
          </div>
          <div className="footer__nav">
            <div className="footer__cols">
              {FOOTER_COLUMNS.map((links, i) => (
                <div className="footer__col" key={i}>
                  {links.map((link) => (
                    <FooterLink key={link.label} {...link} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="footer__legal" data-scramble-text="">
          {`© 2026 ${site.name}. All rights reserved.`}
        </p>
      </div>
    </footer>
  );
}
