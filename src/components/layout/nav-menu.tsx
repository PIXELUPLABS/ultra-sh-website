"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SITE_MENU, site, type SiteLink, type SiteMenu } from "@/config/site";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { route } from "@/lib/utils/route";

/** "/company/" and "/company" are the same page. */
const samePage = (a: string, b: string) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");

interface NavMenuProps {
  signIn: SiteLink;
  cta: SiteLink;
  menu?: SiteMenu;
  /** a page's own logo at the top of the sheet (default: the site's mark, going home) */
  logo?: { name: string; art: ReactNode; href: string };
}

/**
 * Phones only (styles/layout/nav.css): the nav's right-hand box, "Sign in" beside a menu button, and the
 * menu it opens: a panel inset from the screen's edges with the site's pages in large rows (the current one
 * dimmed), smaller links and the lime call to action below. A modal <dialog>, so focus stays in it, Escape
 * closes it and the page behind is inert; the page doesn't scroll while it is open.
 */
export function NavMenu({ signIn, cta, menu = SITE_MENU, logo }: NavMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      // focus the sheet, not its first link: no focus ring on the logo until the keyboard moves
      sheet.current?.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);

  // the page behind doesn't scroll while the menu is open. Its gestures are stopped on the menu itself (it
  // covers the screen), rather than by hiding the page's overflow: that flashed a scrollbar down the edge
  // and, where the bar takes room, moved the page. The sheet still scrolls if it is taller than the screen.
  useEffect(() => {
    const d = dialog.current;
    const s = sheet.current;
    if (!open || !d || !s) return;
    const block = (e: Event) => {
      const canScroll = s.scrollHeight > s.clientHeight;
      if (!canScroll || !s.contains(e.target as Node)) e.preventDefault();
    };
    d.addEventListener("wheel", block, { passive: false });
    d.addEventListener("touchmove", block, { passive: false });
    return () => {
      d.removeEventListener("wheel", block);
      d.removeEventListener("touchmove", block);
    };
  }, [open]);

  // past the phone layout the menu has no button: close it if the window widens while it is open
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 601px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);
  // only the page rows mark the page you're on (Careers also goes to the company page)
  const item = (l: SiteLink, className: string, mark = false) => (
    <a
      className={cx(className, mark && samePage(l.href, pathname) && "is-current")}
      href={route(l.href)}
      aria-current={mark && samePage(l.href, pathname) ? "page" : undefined}
      onClick={close}
    >
      {l.label}
      {l.external && <img src={img("icon-arrow-up-right.svg")} alt="" width={12} height={12} />}
    </a>
  );

  return (
    <div className="nav-m">
      <div className="nav-m__box">
        <a className="nav-m__sign" href={route(signIn.href)}>
          {signIn.label}
        </a>
        <button
          type="button"
          className="nav-m__toggle"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span></span>
          <span></span>
        </button>
      </div>

      <dialog
        ref={dialog}
        className="nav-m__panel"
        aria-label="Menu"
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="nav-m__sheet" ref={sheet} tabIndex={-1}>
          <div className="nav-m__top">
            <a className="nav-m__logo" href={route(logo?.href ?? "/")} aria-label={`${logo?.name ?? site.name} home`} onClick={close}>
              {logo?.art ?? <img src={img("logo-mark.svg")} alt="" width={28.9427} height={28.9829} />}
            </a>
            <button type="button" className="nav-m__close" aria-label="Close menu" onClick={close}>
              <span></span>
              <span></span>
            </button>
          </div>
          <nav className="nav-m__pages" aria-label="Pages">
            {menu.pages.map((l) => (
              <div className="nav-m__row" key={l.label}>
                {item(l, "nav-m__page", true)}
              </div>
            ))}
          </nav>
          <div className="nav-m__foot">
            <div className="nav-m__more">{menu.more.map((l) => <div key={l.label}>{item(l, "nav-m__small")}</div>)}</div>
            <div className="nav-m__act">
              <a className="nav-m__small" href={route(signIn.href)} onClick={close}>
                {signIn.label}
              </a>
              <a className="nav-m__cta" href={route(cta.href)} onClick={close}>
                {cta.label}
                <span className="nav-m__dot"></span>
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
