import type { SiteLink } from "@/config/site";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { route } from "@/lib/utils/route";

/** Section link in the top bar: lime wipe and label scramble on hover; an arrow when it leaves the site. */
export function NavLink({ label, href, external }: SiteLink) {
  return (
    <a className={cx("nav__link", external && "nav__link--ext")} href={route(href)} data-scramble-hover="">
      <span className="nav__fill"></span>
      <span className="nav__txt" data-scramble-hover-text="">
        {label}
      </span>
      {external && <img className="nav__arrow" src={img("icon-arrow-up-right.svg")} alt="" width={12} height={12} />}
    </a>
  );
}
