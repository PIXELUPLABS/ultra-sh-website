import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { FOOTER_COLUMNS, site, type SiteLink } from "@/config/site";
import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { FooterLink } from "./footer-link";

interface SiteFooterProps {
  /** the button under the headline (default: "Get in touch", by email) */
  cta?: SiteLink;
  /** link columns (default: the home page's) */
  columns?: SiteLink[][];
  /** a page's own class on the footer, for its adjustments */
  className?: string;
}

const DEFAULT_CTA: SiteLink = { label: "Get in touch", href: `mailto:${site.contactEmail}` };

/** Lime footer, sticky under the page: the content above slides up off it like a sheet. */
export function SiteFooter({ cta = DEFAULT_CTA, columns = FOOTER_COLUMNS, className }: SiteFooterProps) {
  return (
    <footer className={className ? `footer ${className}` : "footer"}>
      <div className="footer__main" data-footer="">
        <div className="footer__box">
          <div className="footer__brand">
            <div className="footer__brand-top">
              <SplitHeading className="display display--dark footer__title" indent>
                STRONGEST FOUNDATION
              </SplitHeading>
              <div className="footer__btn-wrap">
                <ScrambleButton variant="dark" href={route(cta.href)} label={cta.label} />
              </div>
            </div>
            <img className="footer__logo" src={img("footer-logo.svg")} alt={site.name} loading="lazy" width={268} height={260} data-footer-logo="" />
          </div>
          <div className="footer__nav">
            <div className="footer__cols">
              {columns.map((links, i) => (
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
