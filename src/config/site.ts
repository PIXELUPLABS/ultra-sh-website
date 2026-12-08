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

/** The thin bar above the nav. */
export const ANNOUNCEMENT = {
  text: "Introducing Ultra.sh sandboxes for AI agents.",
  /** `context` is read out by screen readers after the label (the link on its own says only "Learn more") */
  link: { label: "Learn more", context: "about Ultra.sh sandboxes", href: "/" },
} as const;

export const SITE_NAV_LINKS: SiteLink[] = [
  { label: "Home 2", href: "/home-2" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Compare", href: "/compare" },
  { label: "Docs", href: "/#why", external: true },
];

/** Right side of the nav: a plain link, then the lime call to action. */
export const SITE_NAV_ACTIONS = {
  secondary: { label: "Sign in", href: "/#pricing" },
  primary: { label: "Create a sandbox", href: "/#pricing" },
} as const;

export const SITE_FOOTER_COLUMNS: SiteLink[][] = [
  [
    { label: "Pricing/", href: "/#pricing" },
    { label: "Regions/", href: "/contact#locations" },
    { label: "Docs/", href: "/#why" },
  ],
  [
    { label: "Status/", href: "/" },
    { label: "Blog/", href: "/blog" },
    { label: "Careers/", href: "/" },
  ],
  [{ label: "Contact/", href: "/contact" }],
];
