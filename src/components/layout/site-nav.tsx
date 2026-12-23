import type { ReactNode } from "react";
import { NAV_LINKS, site, type SiteLink, type SiteMenu } from "@/config/site";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { route } from "@/lib/utils/route";
import { NavLink } from "./nav-link";
import { NavMenu } from "./nav-menu";

export interface SiteNavBrand {
  name: string;
  bar: ReactNode;
  menu: ReactNode;
}

interface SiteNavProps {
  /** the links beside the logo (default: the home page's sections) */
  links?: SiteLink[];
  /** right side: a plain link (or two) and the lime call to action (inner pages) */
  actions?: { secondary: SiteLink; tertiary?: SiteLink; primary: SiteLink };
  /** the phone menu's links (default: the site's pages) */
  menu?: SiteMenu;
  /** where the logo goes (default: the top of this page) */
  logoHref?: string;
  /** a page's own logo in place of the site's mark: in the bar, in the phone menu, and the name read out for it */
  brand?: SiteNavBrand;
}

/** Sticky top bar; hides while scrolling down (lib/motion/smooth-scroll.ts). */
export function SiteNav({ links = NAV_LINKS, actions, menu, logoHref = "#top", brand }: SiteNavProps) {
  const linkRow = (
    <nav className="nav__links" aria-label="Primary">
      {links.map((link) => (
        <NavLink key={link.label} {...link} />
      ))}
    </nav>
  );
  return (
    <header className={cx("nav", actions && "nav--inner")} data-nav="">
      <div className="nav__inner">
        <a className="nav__logo" href={route(logoHref)} aria-label={`${brand?.name ?? site.name} home`}>
          {brand?.bar ?? <img src={img("logo-mark.svg")} alt="" width={28.9427} height={28.9829} />}
        </a>
        {actions ? (
          <>
            {/* the links and the plain action share one row, which scrolls sideways on small screens */}
            <div className="nav__row">
              {linkRow}
              {[actions.secondary, actions.tertiary].map(
                (link) =>
                  link && (
                    <a className="nav__link nav__link--action" href={route(link.href)} key={link.label} data-scramble-hover="">
                      <span className="nav__fill"></span>
                      <span className="nav__txt" data-scramble-hover-text="">
                        {link.label}
                      </span>
                    </a>
                  ),
              )}
            </div>
            <a className="nav__cta" href={route(actions.primary.href)} data-scramble-hover="">
              <span className="nav__cta-txt" data-scramble-hover-text="">
                {actions.primary.label}
              </span>
              <span className="nav__cta-dot"></span>
            </a>
            {/* phones: "Sign in" and the menu button in place of the row and the call to action */}
            <NavMenu signIn={actions.secondary} cta={actions.primary} menu={menu} logo={brand && { name: brand.name, art: brand.menu, href: logoHref }} />
          </>
        ) : (
          linkRow
        )}
      </div>
    </header>
  );
}
