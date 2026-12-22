export const site = {
  name: "Ultra.sh",
  title: "Ultra.sh — Industrial-grade cloud",
  description: "Dedicated AMD EPYC hosts, managed for you, with real people on duty 24/7.",
  themeColor: "#000000",
  contactEmail: "hello@ultra.sh",
} as const;

export interface SiteLink {
  label: string;
  /** "#id" on the same page, "/path" for another page of the site (route() adds the base path), or a full URL */
  href: string;
  /** opens outside the site: the nav shows an arrow beside it */
  external?: boolean;
}

/** The home page's nav: its own sections, named as in their eyebrows, then the compare, company, blog and contact pages. */
export const NAV_LINKS: SiteLink[] = [
  { label: "Problem", href: "#problem" },
  { label: "Performance", href: "#performance" },
  { label: "Calculator", href: "#calculator" },
  { label: "Why Ultra", href: "#why" },
  { label: "Partners", href: "#partners" },
  { label: "Compare", href: "/compare" },
  { label: "Company", href: "/company" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS: SiteLink[][] = [
  [
    { label: "Plans/", href: "#calculator" },
    { label: "Regions/", href: "#partners" },
    { label: "Docs/", href: "#why" },
  ],
  [
    { label: "Status/", href: "#top" },
    { label: "Blog/", href: "#top" },
    { label: "Careers/", href: "#top" },
  ],
  [{ label: "Contact/", href: "#get-started" }],
];

/* ---- inner pages (the newer chrome in the Figma file: contact, and pages after it) ----
   There are no Pricing, Docs, Status, Blog, Careers, sign-in or dashboard pages yet, so these
   point at the closest part of the home page; change them here when those pages exist. */

export interface Announcement {
  text: string;
  /** `context` is read out by screen readers after the label (the link on its own says only "Learn more") */
  link: { label: string; context?: string; href: string };
}

/** The thin bar above the nav. */
export const ANNOUNCEMENT: Announcement = {
  text: "Introducing Ultra.sh sandboxes for AI agents.",
  link: { label: "Learn more", context: "about Ultra.sh sandboxes", href: "/" },
};

export const SITE_NAV_LINKS: SiteLink[] = [
  { label: "Pricing", href: "/pricing" },
  { label: "Compare", href: "/compare" },
  { label: "Docs", href: "/#hero", external: true },
];

export interface SiteMenu {
  pages: SiteLink[];
  more: SiteLink[];
}

/** The phone menu (opened from the nav's menu button): the site's pages, then smaller links. */
export const SITE_MENU: SiteMenu = {
  pages: [
    { label: "Pricing", href: "/pricing" },
    { label: "Compare", href: "/compare" },
    { label: "Company", href: "/company" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  more: [
    { label: "Docs", href: "/#hero", external: true },
    { label: "Careers", href: "/company" },
  ],
};

/** Right side of the nav: a plain link, then the lime call to action. */
export const SITE_NAV_ACTIONS = {
  secondary: { label: "Sign in", href: "/#hero" },
  primary: { label: "Create a sandbox", href: "/#hero" },
} as const;

/** The footer's button: the home page's hero, on every page. */
export const SITE_FOOTER_CTA: SiteLink = { label: "Talk to us", href: "/#hero" };

export const SITE_FOOTER_COLUMNS: SiteLink[][] = [
  [
    { label: "Pricing/", href: "/pricing" },
    { label: "Compare/", href: "/compare" },
    { label: "Docs/", href: "/#why" },
  ],
  [
    { label: "Company/", href: "/company" },
    { label: "Blog/", href: "/blog" },
    { label: "Careers/", href: "/company" },
  ],
  [{ label: "Contact/", href: "/contact" }],
];
