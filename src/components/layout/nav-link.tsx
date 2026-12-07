import type { SiteLink } from "@/config/site";

/** Section link in the top bar: lime wipe and label scramble on hover. */
export function NavLink({ label, href }: SiteLink) {
  return (
    <a className="nav__link" href={href} data-scramble-hover="">
      <span className="nav__fill"></span>
      <span className="nav__txt" data-scramble-hover-text="">
        {label}
      </span>
    </a>
  );
}
