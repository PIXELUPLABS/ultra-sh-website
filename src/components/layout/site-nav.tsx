import { NAV_LINKS, site } from "@/config/site";
import { img } from "@/lib/utils/asset";
import { NavLink } from "./nav-link";

/** Sticky top bar; hides while scrolling down (lib/motion/smooth-scroll.ts). */
export function SiteNav() {
  return (
    <header className="nav" data-nav="">
      <div className="nav__inner">
        <a className="nav__logo" href="#top" aria-label={`${site.name} home`}>
          <img src={img("logo-mark.svg")} alt="" width={28.9427} height={28.9829} />
        </a>
        <nav className="nav__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.label} {...link} />
          ))}
        </nav>
      </div>
    </header>
  );
}
