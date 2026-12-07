export const site = {
  name: "Ultra.sh",
  title: "Ultra.sh — Industrial-grade cloud",
  description: "Dedicated AMD EPYC hosts, managed for you, with real people on duty 24/7.",
  themeColor: "#000000",
  contactEmail: "hello@ultra.sh",
} as const;

export interface SiteLink {
  label: string;
  href: string;
}

/** The page's own sections, named as in their eyebrows. */
export const NAV_LINKS: SiteLink[] = [
  { label: "Problem", href: "#problem" },
  { label: "Performance", href: "#performance" },
  { label: "Calculator", href: "#calculator" },
  { label: "Why Ultra", href: "#why" },
  { label: "Partners", href: "#partners" },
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
