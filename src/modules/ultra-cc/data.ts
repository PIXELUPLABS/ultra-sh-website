import type { Announcement, SiteLink, SiteMenu } from "@/config/site";

/* The Ultra.cc page's copy, word for word from "Ultra.cc / Home page copy, V1" (December 2026), section by section:
   the opening, plans, apps, Ultra.cc or a VPS, support and trust, FAQ, the close and the footer. The copy's rules:
   never "seedbox", "unlimited" or "SLA"; Plex, Jellyfin and Emby always together; the server and network are "shared";
   Cure53 only in the footer. Prices in the text are US dollars, as in the copy. */

const DOCS = "https://docs.ultra.cc";
const LINKS = {
  plans: "#plans",
  apps: "#apps",
  allApps: `${DOCS}/applications`, // ultra.cc/apps once that page exists
  requestApp: "https://feedback.ultra.cc",
  news: "https://ultra.cc/announcements",
  contact: "https://ultra.cc/contact",
  clientArea: "https://my.ultra.cc/",
  controlPanel: "https://cp.ultra.cc/",
  discord: "https://discord.ultra.cc",
  status: "https://status.ultra.cc",
  bugBounty: `${DOCS}/policies/bug-bounty-program`,
};

type Link = { label: string; href: string };

/* ---------- 01 the opening ---------- */

export const META = {
  title: "Plex, Jellyfin and Emby Hosting with 50+ One-Click Apps | Ultra.cc",
  description:
    "Your own slice of a powerful shared server, with Plex, Jellyfin, Emby and 50+ apps in one click. Unmetered downloads, 24/7 support and a 7-day money-back guarantee.",
};

export const UC_ANNOUNCEMENT: Announcement = {
  text: "Plex, Jellyfin and Emby included on every Metaliux plan.",
  link: { label: "See plans", href: LINKS.plans },
};

export const UC_NAV_LINKS: SiteLink[] = [
  { label: "Plans", href: LINKS.plans },
  { label: "Apps", href: LINKS.apps },
  { label: "Docs", href: DOCS, external: true },
  { label: "News", href: LINKS.news, external: true },
  { label: "Contact", href: LINKS.contact, external: true },
];

export const UC_NAV_ACTIONS = {
  secondary: { label: "Client Area", href: LINKS.clientArea },
  tertiary: { label: "Control Panel", href: LINKS.controlPanel },
  primary: { label: "See plans", href: LINKS.plans },
};

export const UC_MENU: SiteMenu = {
  pages: UC_NAV_LINKS.map(({ label, href }) => ({ label, href })),
  more: [{ label: "Control Panel", href: LINKS.controlPanel, external: true }],
};

export const HERO = {
  /** the page's h1, styled small over the display headline */
  eyebrow: "Specialized apps hosting for Plex, Jellyfin, Emby and 50+ apps",
  title: ["Your whole media stack.", "One click per app."],
  text: "Ultra.cc is specialized apps hosting: your own slice of a powerful shared server. Install Plex, Jellyfin, Emby, Sonarr, Radarr, qBittorrent, SABnzbd and 50+ more apps in one click, in the Netherlands, Canada and Singapore. Plans from $7.95 a month. Plex, Jellyfin and Emby included from $16.95.",
  primary: { label: "See plans", href: LINKS.plans },
  secondary: { label: "Browse the apps", href: LINKS.apps },
};

/** icon: the home page hero's marks (public/assets/img/home-v2/proof-*.svg) */
export const POINTS = [
  { icon: "apps", label: "Apps", title: "50+ apps", text: "One click to install, restart or repair." },
  { icon: "network", label: "Network", title: "50 Gbps shared", text: "Unmetered downloads and FTP uploads." },
  { icon: "support", label: "Support", title: "Within the hour", text: "Real people, 24/7." },
  { icon: "guarantee", label: "No risk", title: "7-day money-back", text: "Guarantee on your first order." },
];

/* ---------- 02 plans ---------- */

export type Currency = "eur" | "gbp" | "usd";
export type Cycle = "monthly" | "quarterly" | "semiannually" | "annually";

export const CURRENCIES: { id: Currency; label: string; name: string }[] = [
  { id: "eur", label: "€ EUR", name: "Euro" },
  { id: "gbp", label: "£ GBP", name: "British pound sterling" },
  { id: "usd", label: "$ USD", name: "United States dollar" },
];

/** `save`: the cycle's savings label ("Save 10%"), shown in its option once Ultra.cc confirms the figures */
export const CYCLES: { id: Cycle; label: string; title: string; save?: string }[] = [
  { id: "monthly", label: "Monthly", title: "Billed every month" },
  { id: "quarterly", label: "3 months", title: "Billed every 3 months" },
  { id: "semiannually", label: "6 months", title: "Billed every 6 months" },
  { id: "annually", label: "Yearly", title: "Billed every 12 months" },
];

export type PlanId = "lancer" | "spirit" | "tin" | "iron" | "steel" | "nickel" | "bronze" | "gold" | "platinum" | "tomcat" | "raptor" | "valkyrie" | "blackbird";

export type Plan = {
  id: PlanId;
  name: string;
  /** the plan's range, as Ultra.cc groups them */
  series: string;
  storage: string;
  upload: string;
  /** Plex, Jellyfin and Emby */
  media: "Included" | "Not included";
  locations: string[];
  /** the order button's label: "No stock" is shown disabled */
  action: "Choose location" | "No stock";
};

const NL = ["Netherlands"];
const NL_CA = ["Netherlands", "Canada"];
const NL_CA_SG = ["Netherlands", "Canada", "Singapore"];

export const PLANS = {
  title: "Plans and pricing.",
  text: "Every plan comes with 50+ one-click apps, unmetered downloads, 24/7 support and a 7-day money-back guarantee.",
  note: "For personal use, with media you own or have the right to host. Server and network are shared. Downloads and FTP uploads are unmetered. Monthly upload resets on your renewal date; if you use it all, upload slows to 100 Mbit/s (10 Mbit/s on Essential) until then, or you can add more. Plex, Jellyfin and Emby streaming doesn’t count toward it. 7-day money-back guarantee on your first order: the refund depends on how much you’ve uploaded, and cryptocurrency payments can’t be refunded. Pay by card, PayPal or cryptocurrency.",
};

export type PlanGroupData = { name: string; lead: string; text: string; plans: Plan[] };

export const METALIUX: PlanGroupData = {
  name: "Metaliux.",
  lead: "Every feature, with Plex, Jellyfin and Emby included.",
  text: "Netherlands, Canada and Singapore.",
  plans: [
    { id: "tin", name: "Tin", series: "Metaliux", storage: "4 TB", upload: "10 TB", media: "Included", locations: NL_CA_SG, action: "Choose location" },
    { id: "iron", name: "Iron", series: "Metaliux", storage: "6 TB", upload: "15 TB", media: "Included", locations: NL_CA_SG, action: "Choose location" },
    { id: "steel", name: "Steel", series: "Metaliux", storage: "8 TB", upload: "20 TB", media: "Included", locations: NL_CA_SG, action: "Choose location" },
    { id: "nickel", name: "Nickel", series: "Metaliux", storage: "12 TB", upload: "30 TB", media: "Included", locations: NL_CA_SG, action: "Choose location" },
    { id: "bronze", name: "Bronze", series: "Metaliux", storage: "16 TB", upload: "40 TB", media: "Included", locations: NL_CA_SG, action: "Choose location" },
    { id: "gold", name: "Gold", series: "Metaliux", storage: "22 TB", upload: "55 TB", media: "Included", locations: NL_CA_SG, action: "Choose location" },
    { id: "platinum", name: "Platinum", series: "Metaliux", storage: "28 TB", upload: "70 TB", media: "Included", locations: NL, action: "Choose location" },
  ],
};

export const ESSENTIAL: PlanGroupData & { nudge: { from: PlanId; to: PlanId; text: [string, string] } } = {
  name: "Essential.",
  lead: "The entry level.",
  text: "Apps and downloads, without media servers. Netherlands.",
  /** the figure between the two is `to`'s price less `from`'s, in the chosen currency and cycle ("$4" as the page opens) */
  nudge: { from: "spirit", to: "tin", text: ["For ", " more, Tin gives you double the storage, 2.5× the upload, and Plex, Jellyfin and Emby."] },
  plans: [
    { id: "lancer", name: "Lancer", series: "Essential", storage: "1 TB", upload: "2 TB", media: "Not included", locations: NL, action: "Choose location" },
    { id: "spirit", name: "Spirit", series: "Essential", storage: "2 TB", upload: "4 TB", media: "Not included", locations: NL, action: "Choose location" },
  ],
};

export const UPGRADE = {
  title: "Upgrading is easy. Going back is the hard part.",
  text: "Start anywhere. When you’re ready, we upgrade your plan and move your data with minimal interruption.",
  button: { label: "Upgrade", href: `${DOCS}/client-area/upgrade-or-downgrade-your-service` },
};

export const NVME: PlanGroupData = {
  name: "Bolt NVMe.",
  lead: "Everything in Metaliux, plus speed.",
  text: "Very fast NVMe storage for quick reads and writes. Tomcat 950 GB to Blackbird 3.8 TB, from $20.25 a month. Netherlands and Canada.",
  plans: [
    { id: "tomcat", name: "Tomcat", series: "Bolt NVMe", storage: "950 GB", upload: "15 TB", media: "Included", locations: NL_CA, action: "Choose location" },
    { id: "raptor", name: "Raptor", series: "Bolt NVMe", storage: "1.9 TB", upload: "30 TB", media: "Included", locations: NL_CA, action: "No stock" },
    { id: "valkyrie", name: "Valkyrie", series: "Bolt NVMe", storage: "2.8 TB", upload: "45 TB", media: "Included", locations: NL_CA, action: "Choose location" },
    { id: "blackbird", name: "Blackbird", series: "Bolt NVMe", storage: "3.8 TB", upload: "60 TB", media: "Included", locations: NL_CA, action: "No stock" },
  ],
};

/** the names of a plan's rows */
export const PLAN_ROWS = { storage: "Storage", upload: "Monthly upload", price: "A month", speed: "Shared upload speed", speedValue: "50 Gbps", media: "Plex, Jellyfin and Emby", locations: "Locations" };

/* ---------- 03 apps ---------- */

export const APPS = {
  title: ["One-click apps:", "Plex, Jellyfin, Emby", "50+ more."],
  text: "Pick an app in your control panel and it installs in one click. Restart, update or repair it from the same place. These are our official apps, and we support them.",
  groups: [
    { label: "Media servers", tag: "Metaliux and Bolt NVMe", apps: ["Plex", "Jellyfin", "Emby"] },
    { label: "Automation", apps: ["Sonarr", "Radarr", "Lidarr", "Prowlarr", "Bazarr", "Autobrr"] },
    { label: "Downloads", apps: ["qBittorrent", "Deluge", "Transmission", "rTorrent and ruTorrent", "SABnzbd", "NZBGet", "JDownloader2"] },
    { label: "Requests and stats", apps: ["Seerr", "Tautulli", "Jellystat", "Homarr"] },
    { label: "Books and audio", apps: ["Audiobookshelf", "Navidrome", "Kavita", "Calibre-Web"] },
    { label: "Files and sync", apps: ["Nextcloud", "Syncthing", "Resilio Sync", "FileBrowser"] },
  ] as { label: string; tag?: string; apps: string[] }[],
  all: { label: "See all apps", href: LINKS.allApps },
  missing: { text: "Missing one?", link: { label: "Request an app", href: LINKS.requestApp } },
  perks: [
    { icon: "click", label: "One-click apps", title: "Install in one click.", text: "Install, restart and repair every official app from the control panel. Regular updates included." },
    { icon: "media", label: "Media servers", title: "Plex, Jellyfin and Emby.", text: "Included with every Metaliux and Bolt NVMe plan. No add-on fee." },
    { icon: "network", label: "Network", title: "50 Gbps, shared.", text: "Unmetered downloads and unmetered FTP uploads. Plex, Jellyfin and Emby streaming doesn’t count toward your upload." },
    { icon: "shell", label: "Your own shell", title: "A Linux shell of your own.", text: "SSH, SFTP and FTP access, jailed to your home directory. No root or sudo." },
    {
      icon: "install",
      label: "Your own apps",
      title: "Bring your own apps.",
      text: "Install apps we don’t offer, as long as they run from your home directory without Docker or sudo. You look after those yourself.",
      link: { label: "How to install your own", href: `${DOCS}/unofficial-application-installers/generic-software-installation` },
    },
    { icon: "private", label: "Private access", title: "Your own VPN.", text: "WireGuard, OpenVPN and Tailscale on supported plans." },
  ] as { icon: string; label: string; title: string; text: string; link?: Link }[],
  note: "Everything on Ultra.cc is shared: you get a slice of a server and its network, never the whole thing. No root, sudo, Docker or dedicated IP. Media servers are not available on Essential plans. We support the apps in our one-click installer; apps you install yourself are yours to maintain.",
};

/* ---------- 04 Ultra.cc or a VPS ---------- */

export const VPS = {
  title: ["Ultra.cc or", "a VPS for Plex?"],
  text: "With a VPS, you get an empty server and set up everything yourself. With Ultra.cc, you get a slice of a powerful shared server with the apps ready to install, and help when an official app misbehaves.",
  columns: ["Ultra.cc", "A VPS"],
  rows: [
    ["Setup", "One-click installers for 50+ apps", "You install and configure everything"],
    ["Updates", "Regular updates for official apps", "You patch the system and every app"],
    ["Help", "24/7 ticket support for official apps", "Usually none for your own software"],
    ["Access", "Linux shell in your home directory, no root", "Full root access"],
    ["Skills you need", "Some, or the will to learn", "Linux admin skills"],
  ],
  note: "You’ll still need some technical skills, or be happy to learn. We make it easier, not automatic.",
  link: { label: "Read the getting started guide", href: `${DOCS}/getting-started` },
};

/* ---------- 05 support and trust ---------- */

/** icon: the card's mark (components/card-icon.tsx), in the home page's hexagon style */
/** the marks drawn in components/card-icon.tsx */
export type CardMark = "docs" | "community" | "ticket" | "status" | "uptime" | "panel" | "move";
export type Card = { label: string; title: string; text: string; button: Link; icon: CardMark };

export const SUPPORT = {
  title: ["24/7 support,", "answered within the hour."],
  text: "Open a ticket any time and a real person from our team answers within the hour. Coming from another host? We’ll help move your data.",
  cards: [
    { icon: "ticket", label: "Tickets", title: "Within the hour.", text: "24/7, for every official app.", button: { label: "Open a ticket", href: "https://my.ultra.cc/submitticket.php" } },
    { icon: "docs", label: "Docs", title: "A guide for every app.", text: "Setup, SSH and troubleshooting.", button: { label: "Read the docs", href: DOCS } },
    { icon: "community", label: "Community", title: "Discord.", text: "Swap tips with other users, including for apps you install yourself.", button: { label: "Join Discord", href: LINKS.discord } },
    { icon: "status", label: "Status", title: "Live server status.", text: "See every location in real time.", button: { label: "View status", href: LINKS.status } },
  ] as Card[],
  facts: [
    { strong: "7-day money-back guarantee", text: "on your first order." },
    { strong: "Two-factor sign-in", text: "on your control panel." },
    { strong: "Bug bounty:", text: "found a bug? Report it through our", link: { label: "bug bounty program", href: LINKS.bugBounty } },
  ] as { strong: string; text: string; link?: Link }[],
  note: "Official support is by ticket. Discord is our community, not a support channel.",
  reviews: {
    score: "4.8 / 5",
    /** the same score, for the five stars */
    rating: 4.8,
    text: "Rated Excellent on Trustpilot from 1,100+ reviews.",
    button: { label: "Read the reviews", href: "https://www.trustpilot.com/review/ultra.cc" },
    /* short lines from public Trustpilot reviews, given in the copy. To come from Trustpilot's own widget (names and
       dates) once there is an account to load it with; skip any review that says "seedbox" */
    quotes: [
      { icon: "uptime", label: "Uptime", text: "Uptime and reliability have been excellent." },
      { icon: "panel", label: "Control panel", text: "Control panel makes everything easy to install and manage." },
      { icon: "move", label: "Moving in", text: "Glad I migrated here." },
    ] as { icon: CardMark; label: string; text: string }[],
  },
};

/* ---------- 06 FAQ ---------- */

export const FAQ = {
  title: ["Questions", "before you start."],
  text: "Short answers here. Everything else is in the",
  link: { label: "full FAQ", href: `${DOCS}/getting-started/faq` },
  items: [
    { q: "What is Ultra.cc?", a: "Specialized apps hosting: your own slice of a powerful shared server, where you install Plex, Jellyfin, Sonarr and 50+ other apps in one click. It’s for personal use, with media you own or have the right to host." },
    { q: "Can I host Plex, Jellyfin or Emby on Ultra.cc?", a: "Yes. All three are included on every Metaliux and Bolt NVMe plan, from $16.95 a month, and install in one click. Streaming from them doesn’t count toward your monthly upload." },
    { q: "How is it different from a VPS?", a: "A VPS is an empty server you set up and maintain yourself. On Ultra.cc the apps are ready to install, and we support the official ones." },
    { q: "Which plan should I pick?", a: "Want Plex, Jellyfin or Emby? Pick Metaliux, which has every feature. Essential is the entry level, without media servers. Bolt NVMe adds very fast storage." },
    { q: "How easy is it to upgrade?", a: "Very. Open a ticket and we upgrade your plan and move your data with minimal interruption." },
    { q: "Can I install my own apps?", a: "Yes, if they run from your home directory without Docker or sudo. You maintain those yourself; we support the apps in our one-click installer." },
    { q: "Do I get root access?", a: "No. You get a Linux shell with SSH, SFTP and FTP, jailed to your home directory. No root or sudo." },
    { q: "What counts toward my monthly upload?", a: "Data you send out from your apps. Downloads and FTP uploads are unmetered, and Plex, Jellyfin and Emby streaming don’t count." },
    { q: "Do I need to live near the server?", a: "No. Pick the location closest to you for the best speed: the Netherlands for Europe, Canada for North America, Singapore for Asia." },
    { q: "Is there a money-back guarantee?", a: "Yes, 7 days on your first order. The refund depends on how much you’ve uploaded, and cryptocurrency payments can’t be refunded." },
    { q: "How can I pay?", a: "Card, PayPal or cryptocurrency. Prices in US dollars, euros or pounds." },
  ],
};

/* ---------- 07 the close and the footer ---------- */

export const CLOSE = {
  title: ["Your apps are", "one click away."],
  text: "Start with Tin: 4 TB, with Plex, Jellyfin and Emby included, for $16.95 a month. 7-day money-back guarantee.",
  primary: { label: "See plans", href: LINKS.plans },
  secondary: { label: "Talk to us", href: LINKS.contact },
};

export const UC_FOOTER = {
  title: "Specialized apps hosting.",
  groups: [
    { label: "Product", links: [{ label: "Plans", href: LINKS.plans }, { label: "Apps", href: LINKS.apps }, { label: "Docs", href: DOCS }, { label: "Service status", href: LINKS.status }] },
    { label: "Community", links: [{ label: "News", href: LINKS.news }, { label: "Discord", href: LINKS.discord }, { label: "Feedback", href: LINKS.requestApp }, { label: "Contact", href: LINKS.contact }] },
    { label: "Your account", links: [{ label: "Client Area", href: LINKS.clientArea }, { label: "Control Panel", href: LINKS.controlPanel }, { label: "Billing and invoices", href: "https://my.ultra.cc/clientarea.php?action=invoices" }] },
    { label: "Legal and security", links: [{ label: "Terms of Service", href: `${DOCS}/terms-of-service` }, { label: "Bug Bounty Program", href: LINKS.bugBounty }, { label: "Security audit by Cure53", href: "https://cure53.de/" }] },
  ],
  legal: "Ultra.cc is the marketing name of SlashN Services Pte. Ltd. © 2026",
};

/** Every plan's price in each currency and billing cycle, from Ultra.cc's billing system: [per month, how it is billed]. */
export const PRICES: Record<PlanId, Record<Currency, Record<Cycle, [string, string]>>> = {
  lancer: {
    eur: { monthly: ["€6.50", "Billed monthly"], quarterly: ["€6.50", "€19.50 billed every 3 months"], semiannually: ["€6.18", "€37.05 billed every 6 months"], annually: ["€5.85", "€70.20 billed yearly"] },
    gbp: { monthly: ["£5.95", "Billed monthly"], quarterly: ["£5.95", "£17.85 billed every 3 months"], semiannually: ["£5.65", "£33.92 billed every 6 months"], annually: ["£5.36", "£64.26 billed yearly"] },
    usd: { monthly: ["$7.95", "Billed monthly"], quarterly: ["$7.95", "$23.85 billed every 3 months"], semiannually: ["$7.55", "$45.32 billed every 6 months"], annually: ["$7.16", "$85.86 billed yearly"] },
  },
  spirit: {
    eur: { monthly: ["€10.95", "Billed monthly"], quarterly: ["€10.95", "€32.85 billed every 3 months"], semiannually: ["€10.40", "€62.42 billed every 6 months"], annually: ["€9.86", "€118.26 billed yearly"] },
    gbp: { monthly: ["£9.95", "Billed monthly"], quarterly: ["£9.95", "£29.85 billed every 3 months"], semiannually: ["£9.45", "£56.72 billed every 6 months"], annually: ["£8.96", "£107.46 billed yearly"] },
    usd: { monthly: ["$12.95", "Billed monthly"], quarterly: ["$12.95", "$38.85 billed every 3 months"], semiannually: ["$12.30", "$73.82 billed every 6 months"], annually: ["$11.66", "$139.86 billed yearly"] },
  },
  tin: {
    eur: { monthly: ["€13.95", "Billed monthly"], quarterly: ["€12.56", "€37.67 billed every 3 months"], semiannually: ["€11.16", "€66.96 billed every 6 months"], annually: ["€9.77", "€117.18 billed yearly"] },
    gbp: { monthly: ["£12.95", "Billed monthly"], quarterly: ["£11.66", "£34.97 billed every 3 months"], semiannually: ["£10.36", "£62.16 billed every 6 months"], annually: ["£9.07", "£108.78 billed yearly"] },
    usd: { monthly: ["$16.95", "Billed monthly"], quarterly: ["$15.26", "$45.77 billed every 3 months"], semiannually: ["$13.56", "$81.36 billed every 6 months"], annually: ["$11.87", "$142.38 billed yearly"] },
  },
  iron: {
    eur: { monthly: ["€20.95", "Billed monthly"], quarterly: ["€18.86", "€56.57 billed every 3 months"], semiannually: ["€16.76", "€100.56 billed every 6 months"], annually: ["€14.67", "€175.98 billed yearly"] },
    gbp: { monthly: ["£18.95", "Billed monthly"], quarterly: ["£17.06", "£51.17 billed every 3 months"], semiannually: ["£15.16", "£90.96 billed every 6 months"], annually: ["£13.27", "£159.18 billed yearly"] },
    usd: { monthly: ["$24.95", "Billed monthly"], quarterly: ["$22.46", "$67.37 billed every 3 months"], semiannually: ["$19.96", "$119.76 billed every 6 months"], annually: ["$17.47", "$209.58 billed yearly"] },
  },
  steel: {
    eur: { monthly: ["€26.95", "Billed monthly"], quarterly: ["€24.26", "€72.77 billed every 3 months"], semiannually: ["€21.56", "€129.36 billed every 6 months"], annually: ["€18.87", "€226.38 billed yearly"] },
    gbp: { monthly: ["£23.95", "Billed monthly"], quarterly: ["£21.56", "£64.67 billed every 3 months"], semiannually: ["£19.16", "£114.96 billed every 6 months"], annually: ["£16.77", "£201.18 billed yearly"] },
    usd: { monthly: ["$30.95", "Billed monthly"], quarterly: ["$27.86", "$83.57 billed every 3 months"], semiannually: ["$24.76", "$148.56 billed every 6 months"], annually: ["$21.67", "$259.98 billed yearly"] },
  },
  nickel: {
    eur: { monthly: ["€38.95", "Billed monthly"], quarterly: ["€35.06", "€105.17 billed every 3 months"], semiannually: ["€31.16", "€186.96 billed every 6 months"], annually: ["€27.27", "€327.18 billed yearly"] },
    gbp: { monthly: ["£33.95", "Billed monthly"], quarterly: ["£30.56", "£91.67 billed every 3 months"], semiannually: ["£27.16", "£162.96 billed every 6 months"], annually: ["£23.77", "£285.18 billed yearly"] },
    usd: { monthly: ["$44.95", "Billed monthly"], quarterly: ["$40.46", "$121.37 billed every 3 months"], semiannually: ["$35.96", "$215.76 billed every 6 months"], annually: ["$31.47", "$377.58 billed yearly"] },
  },
  bronze: {
    eur: { monthly: ["€49.95", "Billed monthly"], quarterly: ["€44.96", "€134.87 billed every 3 months"], semiannually: ["€39.96", "€239.76 billed every 6 months"], annually: ["€34.96", "€419.58 billed yearly"] },
    gbp: { monthly: ["£42.95", "Billed monthly"], quarterly: ["£38.66", "£115.97 billed every 3 months"], semiannually: ["£34.36", "£206.16 billed every 6 months"], annually: ["£30.06", "£360.78 billed yearly"] },
    usd: { monthly: ["$57.95", "Billed monthly"], quarterly: ["$52.16", "$156.47 billed every 3 months"], semiannually: ["$46.36", "$278.16 billed every 6 months"], annually: ["$40.57", "$486.78 billed yearly"] },
  },
  gold: {
    eur: { monthly: ["€65.95", "Billed monthly"], quarterly: ["€59.36", "€178.07 billed every 3 months"], semiannually: ["€52.76", "€316.56 billed every 6 months"], annually: ["€46.17", "€553.98 billed yearly"] },
    gbp: { monthly: ["£56.95", "Billed monthly"], quarterly: ["£51.26", "£153.77 billed every 3 months"], semiannually: ["£45.56", "£273.36 billed every 6 months"], annually: ["£39.87", "£478.38 billed yearly"] },
    usd: { monthly: ["$75.95", "Billed monthly"], quarterly: ["$68.36", "$205.07 billed every 3 months"], semiannually: ["$60.76", "$364.56 billed every 6 months"], annually: ["$53.17", "$637.98 billed yearly"] },
  },
  platinum: {
    eur: { monthly: ["€79.95", "Billed monthly"], quarterly: ["€71.96", "€215.87 billed every 3 months"], semiannually: ["€63.96", "€383.76 billed every 6 months"], annually: ["€55.97", "€671.58 billed yearly"] },
    gbp: { monthly: ["£68.95", "Billed monthly"], quarterly: ["£62.06", "£186.17 billed every 3 months"], semiannually: ["£55.16", "£330.96 billed every 6 months"], annually: ["£48.26", "£579.18 billed yearly"] },
    usd: { monthly: ["$91.95", "Billed monthly"], quarterly: ["$82.76", "$248.27 billed every 3 months"], semiannually: ["$73.56", "$441.36 billed every 6 months"], annually: ["$64.37", "$772.38 billed yearly"] },
  },
  tomcat: {
    eur: { monthly: ["€17.95", "Billed monthly"], quarterly: ["€17.95", "€53.85 billed every 3 months"], semiannually: ["€17.05", "€102.31 billed every 6 months"], annually: ["€16.16", "€193.86 billed yearly"] },
    gbp: { monthly: ["£17.15", "Billed monthly"], quarterly: ["£17.15", "£51.45 billed every 3 months"], semiannually: ["£16.29", "£97.75 billed every 6 months"], annually: ["£15.44", "£185.22 billed yearly"] },
    usd: { monthly: ["$20.25", "Billed monthly"], quarterly: ["$20.25", "$60.75 billed every 3 months"], semiannually: ["$19.24", "$115.45 billed every 6 months"], annually: ["$18.22", "$218.70 billed yearly"] },
  },
  raptor: {
    eur: { monthly: ["€29.95", "Billed monthly"], quarterly: ["€29.95", "€89.85 billed every 3 months"], semiannually: ["€28.45", "€170.71 billed every 6 months"], annually: ["€26.96", "€323.46 billed yearly"] },
    gbp: { monthly: ["£28.50", "Billed monthly"], quarterly: ["£28.50", "£85.50 billed every 3 months"], semiannually: ["£27.08", "£162.45 billed every 6 months"], annually: ["£25.65", "£307.80 billed yearly"] },
    usd: { monthly: ["$33.85", "Billed monthly"], quarterly: ["$33.85", "$101.55 billed every 3 months"], semiannually: ["$32.16", "$192.95 billed every 6 months"], annually: ["$30.47", "$365.58 billed yearly"] },
  },
  valkyrie: {
    eur: { monthly: ["€41.95", "Billed monthly"], quarterly: ["€41.95", "€125.85 billed every 3 months"], semiannually: ["€39.86", "€239.15 billed every 6 months"], annually: ["€37.76", "€453.06 billed yearly"] },
    gbp: { monthly: ["£39.95", "Billed monthly"], quarterly: ["£39.95", "£119.85 billed every 3 months"], semiannually: ["£37.95", "£227.70 billed every 6 months"], annually: ["£35.96", "£431.46 billed yearly"] },
    usd: { monthly: ["$47.50", "Billed monthly"], quarterly: ["$47.50", "$142.50 billed every 3 months"], semiannually: ["$45.13", "$270.75 billed every 6 months"], annually: ["$42.75", "$513.00 billed yearly"] },
  },
  blackbird: {
    eur: { monthly: ["€53.95", "Billed monthly"], quarterly: ["€53.95", "€161.85 billed every 3 months"], semiannually: ["€51.25", "€307.51 billed every 6 months"], annually: ["€48.56", "€582.66 billed yearly"] },
    gbp: { monthly: ["£51.50", "Billed monthly"], quarterly: ["£51.50", "£154.50 billed every 3 months"], semiannually: ["£48.93", "£293.55 billed every 6 months"], annually: ["£46.35", "£556.20 billed yearly"] },
    usd: { monthly: ["$60.95", "Billed monthly"], quarterly: ["$60.95", "$182.85 billed every 3 months"], semiannually: ["$57.90", "$347.41 billed every 6 months"], annually: ["$54.86", "$658.26 billed yearly"] },
  },
};
