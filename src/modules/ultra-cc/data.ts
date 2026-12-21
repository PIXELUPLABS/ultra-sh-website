/* The Ultra.cc page's copy, word for word from ultra.cc (its home page): the plans, their prices in every currency and
   billing cycle, support, and security. */

export const HERO = {
  news: { label: "Latest News", title: "SSH Password Security Updates", href: "https://ultra.cc/announcements/ssh-password-security-updates" },
  title: ["Specialized Apps", "Hosting"],
  text: "Expertly-tuned shared apps hosting starting at just €6.50EUR per month",
};

export type Currency = "eur" | "gbp" | "usd";
export type Cycle = "monthly" | "quarterly" | "semiannually" | "annually";

export const CURRENCIES: { id: Currency; label: string; name: string }[] = [
  { id: "eur", label: "€ EUR", name: "Euro" },
  { id: "gbp", label: "£ GBP", name: "British pound sterling" },
  { id: "usd", label: "$ USD", name: "United States dollar" },
];

export const CYCLES: { id: Cycle; label: string; title: string }[] = [
  { id: "monthly", label: "Monthly", title: "Billed every month" },
  { id: "quarterly", label: "Quarterly", title: "Billed every 3 months" },
  { id: "semiannually", label: "Semiannually", title: "Billed every 6 months" },
  { id: "annually", label: "Annually", title: "Billed every 12 months" },
];

export type PlanId = "lancer" | "spirit" | "tin" | "iron" | "steel" | "nickel" | "bronze" | "gold" | "platinum" | "tomcat" | "raptor" | "valkyrie" | "blackbird";

export type Plan = {
  id: PlanId;
  name: string;
  /** the plan's range, as ultra.cc groups them */
  series: string;
  storage: string;
  upload: string;
  /** Plex, Jellyfin or Emby */
  media: "Included" | "Not Allowed";
  locations: string[];
  /** the order button's label: "No Stock" is shown disabled */
  action: "Order Now" | "Select Location" | "No Stock";
};

const NL = ["Netherlands"];
const NL_CA = ["Netherlands", "Canada"];
const NL_CA_SG = ["Netherlands", "Canada", "Singapore"];

export const HDD = {
  title: "HDD Plans",
  text: "Reliable, all-purpose plans that offer great value and exceptional features.",
  features: ["Unmetered Download", "50Gbps Network", "50Gbps Shared Upload"],
  storageLabel: "HDD Storage",
  plans: [
    { id: "lancer", name: "Lancer", series: "Essential", storage: "1TB", upload: "2TB", media: "Not Allowed", locations: NL, action: "Order Now" },
    { id: "spirit", name: "Spirit", series: "Essential", storage: "2TB", upload: "4TB", media: "Not Allowed", locations: NL, action: "Order Now" },
    { id: "tin", name: "Tin", series: "Metaliux", storage: "4TB", upload: "10TB", media: "Included", locations: NL_CA_SG, action: "Select Location" },
    { id: "iron", name: "Iron", series: "Metaliux", storage: "6TB", upload: "15TB", media: "Included", locations: NL_CA_SG, action: "Select Location" },
    { id: "steel", name: "Steel", series: "Metaliux", storage: "8TB", upload: "20TB", media: "Included", locations: NL_CA_SG, action: "Select Location" },
    { id: "nickel", name: "Nickel", series: "Metaliux", storage: "12TB", upload: "30TB", media: "Included", locations: NL_CA_SG, action: "Select Location" },
    { id: "bronze", name: "Bronze", series: "Metaliux", storage: "16TB", upload: "40TB", media: "Included", locations: NL_CA_SG, action: "Select Location" },
    { id: "gold", name: "Gold", series: "Metaliux", storage: "22TB", upload: "55TB", media: "Included", locations: NL_CA_SG, action: "Select Location" },
    { id: "platinum", name: "Platinum", series: "Metaliux", storage: "28TB", upload: "70TB", media: "Included", locations: NL, action: "Order Now" },
  ] satisfies Plan[] as Plan[],
};

export const NVME = {
  title: "NVMe Plans",
  text: "Extremely fast, NVMe-powered servers connected to our 25+25Gbps network provide plans with extraordinary performance and reliability.",
  features: ["50Gbps Network", "Unmetered Download", "NVMe Storage Devices", "50Gbps Shared Upload"],
  storageLabel: "High-Speed NVMe Storage",
  plans: [
    { id: "tomcat", name: "Tomcat", series: "Bolt NVMe", storage: "950GB", upload: "15TB", media: "Included", locations: NL_CA, action: "Select Location" },
    { id: "raptor", name: "Raptor", series: "Bolt NVMe", storage: "1.9TB", upload: "30TB", media: "Included", locations: NL_CA, action: "No Stock" },
    { id: "valkyrie", name: "Valkyrie", series: "Bolt NVMe", storage: "2.8TB", upload: "45TB", media: "Included", locations: NL_CA, action: "Select Location" },
    { id: "blackbird", name: "Blackbird", series: "Bolt NVMe", storage: "3.8TB", upload: "60TB", media: "Included", locations: NL_CA, action: "No Stock" },
  ] satisfies Plan[] as Plan[],
};

/** the rows every plan card lists, under its storage */
export const PLAN_ROWS = { upload: "Monthly Upload", speed: "Shared Upload Speed", speedValue: "50Gbps", media: "Plex, Jellyfin or Emby", locations: "Availability" };

/** icon: the card's mark (components/card-icon.tsx), in the home page's hexagon style */
export type Card = { title: string; text: string; button: { label: string; href: string }; icon?: "docs" | "community" | "ticket" };

export const SUPPORT = {
  label: "Customer Support",
  title: ["Support you can", "depend on"],
  text: "Providing exceptional customer support is our passion and we do everything in our power to ensure that every issue is resolved swiftly and thoroughly.",
  cards: [
    { icon: "docs", title: "Documentation", text: "Take a look at our ever-expanding collection of comprehensive guides and tutorials.", button: { label: "View Docs", href: "https://docs.ultra.cc" } },
    { icon: "community", title: "Discord Community", text: "Join us on Discord and connect with our community of helpful, like-minded folks just like you.", button: { label: "Join Discord", href: "https://discord.ultra.cc" } },
    { icon: "ticket", title: "Support Tickets", text: "If you’re stuck, please submit a support ticket and our professional support team will assist you within the hour.", button: { label: "Open Ticket", href: "https://my.ultra.cc/submitticket.php" } },
  ] as Card[],
};

export const SECURITY = {
  label: "Security & Privacy",
  title: ["Peace of mind", "is priceless"],
  text: "Having a secure infrastructure is critical for any business, especially for a hosting provider such as Ultra.cc. We are fully committed to the security of our systems and the gateways in place to serve our customers. We continue to strive for a culture of transparency and truthfulness.",
  cards: [
    { title: "External Audits", text: "Our software infrastructure and security is audited by the well-respected and reputed third-party security company, Cure53.", button: { label: "Visit Cure53.de", href: "https://cure53.de/" } },
    { title: "Our Terms of Service", text: "To learn more about our policies and programs to manage and protect your information, please view our Terms of Service.", button: { label: "View Terms of Service", href: "https://docs.ultra.cc/terms-of-service" } },
    { title: "Bug Bounty Program", text: "To learn more about responsible disclosure and how to identify and report bugs, please read our Bug Bounty Program.", button: { label: "View Bug Bounty Program", href: "https://docs.ultra.cc/policies/bug-bounty-program" } },
  ] as Card[],
};

/** Every plan's price in each currency and billing cycle, from ultra.cc: [per month, how it is billed]. */
export const PRICES: Record<PlanId, Record<Currency, Record<Cycle, [string, string]>>> = {
  lancer: {
    eur: { monthly: ["€6.50", "Billed monthly"], quarterly: ["€6.50", "€19.50 billed quarterly"], semiannually: ["€6.18", "€37.05 billed semiannually"], annually: ["€5.85", "€70.20 billed annually"] },
    gbp: { monthly: ["£5.95", "Billed monthly"], quarterly: ["£5.95", "£17.85 billed quarterly"], semiannually: ["£5.65", "£33.92 billed semiannually"], annually: ["£5.36", "£64.26 billed annually"] },
    usd: { monthly: ["$7.95", "Billed monthly"], quarterly: ["$7.95", "$23.85 billed quarterly"], semiannually: ["$7.55", "$45.32 billed semiannually"], annually: ["$7.16", "$85.86 billed annually"] },
  },
  spirit: {
    eur: { monthly: ["€10.95", "Billed monthly"], quarterly: ["€10.95", "€32.85 billed quarterly"], semiannually: ["€10.40", "€62.42 billed semiannually"], annually: ["€9.86", "€118.26 billed annually"] },
    gbp: { monthly: ["£9.95", "Billed monthly"], quarterly: ["£9.95", "£29.85 billed quarterly"], semiannually: ["£9.45", "£56.72 billed semiannually"], annually: ["£8.96", "£107.46 billed annually"] },
    usd: { monthly: ["$12.95", "Billed monthly"], quarterly: ["$12.95", "$38.85 billed quarterly"], semiannually: ["$12.30", "$73.82 billed semiannually"], annually: ["$11.66", "$139.86 billed annually"] },
  },
  tin: {
    eur: { monthly: ["€13.95", "Billed monthly"], quarterly: ["€12.56", "€37.67 billed quarterly"], semiannually: ["€11.16", "€66.96 billed semiannually"], annually: ["€9.77", "€117.18 billed annually"] },
    gbp: { monthly: ["£12.95", "Billed monthly"], quarterly: ["£11.66", "£34.97 billed quarterly"], semiannually: ["£10.36", "£62.16 billed semiannually"], annually: ["£9.07", "£108.78 billed annually"] },
    usd: { monthly: ["$16.95", "Billed monthly"], quarterly: ["$15.26", "$45.77 billed quarterly"], semiannually: ["$13.56", "$81.36 billed semiannually"], annually: ["$11.87", "$142.38 billed annually"] },
  },
  iron: {
    eur: { monthly: ["€20.95", "Billed monthly"], quarterly: ["€18.86", "€56.57 billed quarterly"], semiannually: ["€16.76", "€100.56 billed semiannually"], annually: ["€14.67", "€175.98 billed annually"] },
    gbp: { monthly: ["£18.95", "Billed monthly"], quarterly: ["£17.06", "£51.17 billed quarterly"], semiannually: ["£15.16", "£90.96 billed semiannually"], annually: ["£13.27", "£159.18 billed annually"] },
    usd: { monthly: ["$24.95", "Billed monthly"], quarterly: ["$22.46", "$67.37 billed quarterly"], semiannually: ["$19.96", "$119.76 billed semiannually"], annually: ["$17.47", "$209.58 billed annually"] },
  },
  steel: {
    eur: { monthly: ["€26.95", "Billed monthly"], quarterly: ["€24.26", "€72.77 billed quarterly"], semiannually: ["€21.56", "€129.36 billed semiannually"], annually: ["€18.87", "€226.38 billed annually"] },
    gbp: { monthly: ["£23.95", "Billed monthly"], quarterly: ["£21.56", "£64.67 billed quarterly"], semiannually: ["£19.16", "£114.96 billed semiannually"], annually: ["£16.77", "£201.18 billed annually"] },
    usd: { monthly: ["$30.95", "Billed monthly"], quarterly: ["$27.86", "$83.57 billed quarterly"], semiannually: ["$24.76", "$148.56 billed semiannually"], annually: ["$21.67", "$259.98 billed annually"] },
  },
  nickel: {
    eur: { monthly: ["€38.95", "Billed monthly"], quarterly: ["€35.06", "€105.17 billed quarterly"], semiannually: ["€31.16", "€186.96 billed semiannually"], annually: ["€27.27", "€327.18 billed annually"] },
    gbp: { monthly: ["£33.95", "Billed monthly"], quarterly: ["£30.56", "£91.67 billed quarterly"], semiannually: ["£27.16", "£162.96 billed semiannually"], annually: ["£23.77", "£285.18 billed annually"] },
    usd: { monthly: ["$44.95", "Billed monthly"], quarterly: ["$40.46", "$121.37 billed quarterly"], semiannually: ["$35.96", "$215.76 billed semiannually"], annually: ["$31.47", "$377.58 billed annually"] },
  },
  bronze: {
    eur: { monthly: ["€49.95", "Billed monthly"], quarterly: ["€44.96", "€134.87 billed quarterly"], semiannually: ["€39.96", "€239.76 billed semiannually"], annually: ["€34.96", "€419.58 billed annually"] },
    gbp: { monthly: ["£42.95", "Billed monthly"], quarterly: ["£38.66", "£115.97 billed quarterly"], semiannually: ["£34.36", "£206.16 billed semiannually"], annually: ["£30.06", "£360.78 billed annually"] },
    usd: { monthly: ["$57.95", "Billed monthly"], quarterly: ["$52.16", "$156.47 billed quarterly"], semiannually: ["$46.36", "$278.16 billed semiannually"], annually: ["$40.57", "$486.78 billed annually"] },
  },
  gold: {
    eur: { monthly: ["€65.95", "Billed monthly"], quarterly: ["€59.36", "€178.07 billed quarterly"], semiannually: ["€52.76", "€316.56 billed semiannually"], annually: ["€46.17", "€553.98 billed annually"] },
    gbp: { monthly: ["£56.95", "Billed monthly"], quarterly: ["£51.26", "£153.77 billed quarterly"], semiannually: ["£45.56", "£273.36 billed semiannually"], annually: ["£39.87", "£478.38 billed annually"] },
    usd: { monthly: ["$75.95", "Billed monthly"], quarterly: ["$68.36", "$205.07 billed quarterly"], semiannually: ["$60.76", "$364.56 billed semiannually"], annually: ["$53.17", "$637.98 billed annually"] },
  },
  platinum: {
    eur: { monthly: ["€79.95", "Billed monthly"], quarterly: ["€71.96", "€215.87 billed quarterly"], semiannually: ["€63.96", "€383.76 billed semiannually"], annually: ["€55.97", "€671.58 billed annually"] },
    gbp: { monthly: ["£68.95", "Billed monthly"], quarterly: ["£62.06", "£186.17 billed quarterly"], semiannually: ["£55.16", "£330.96 billed semiannually"], annually: ["£48.26", "£579.18 billed annually"] },
    usd: { monthly: ["$91.95", "Billed monthly"], quarterly: ["$82.76", "$248.27 billed quarterly"], semiannually: ["$73.56", "$441.36 billed semiannually"], annually: ["$64.37", "$772.38 billed annually"] },
  },
  tomcat: {
    eur: { monthly: ["€17.95", "Billed monthly"], quarterly: ["€17.95", "€53.85 billed quarterly"], semiannually: ["€17.05", "€102.31 billed semiannually"], annually: ["€16.16", "€193.86 billed annually"] },
    gbp: { monthly: ["£17.15", "Billed monthly"], quarterly: ["£17.15", "£51.45 billed quarterly"], semiannually: ["£16.29", "£97.75 billed semiannually"], annually: ["£15.44", "£185.22 billed annually"] },
    usd: { monthly: ["$20.25", "Billed monthly"], quarterly: ["$20.25", "$60.75 billed quarterly"], semiannually: ["$19.24", "$115.45 billed semiannually"], annually: ["$18.22", "$218.70 billed annually"] },
  },
  raptor: {
    eur: { monthly: ["€29.95", "Billed monthly"], quarterly: ["€29.95", "€89.85 billed quarterly"], semiannually: ["€28.45", "€170.71 billed semiannually"], annually: ["€26.96", "€323.46 billed annually"] },
    gbp: { monthly: ["£28.50", "Billed monthly"], quarterly: ["£28.50", "£85.50 billed quarterly"], semiannually: ["£27.08", "£162.45 billed semiannually"], annually: ["£25.65", "£307.80 billed annually"] },
    usd: { monthly: ["$33.85", "Billed monthly"], quarterly: ["$33.85", "$101.55 billed quarterly"], semiannually: ["$32.16", "$192.95 billed semiannually"], annually: ["$30.47", "$365.58 billed annually"] },
  },
  valkyrie: {
    eur: { monthly: ["€41.95", "Billed monthly"], quarterly: ["€41.95", "€125.85 billed quarterly"], semiannually: ["€39.86", "€239.15 billed semiannually"], annually: ["€37.76", "€453.06 billed annually"] },
    gbp: { monthly: ["£39.95", "Billed monthly"], quarterly: ["£39.95", "£119.85 billed quarterly"], semiannually: ["£37.95", "£227.70 billed semiannually"], annually: ["£35.96", "£431.46 billed annually"] },
    usd: { monthly: ["$47.50", "Billed monthly"], quarterly: ["$47.50", "$142.50 billed quarterly"], semiannually: ["$45.13", "$270.75 billed semiannually"], annually: ["$42.75", "$513.00 billed annually"] },
  },
  blackbird: {
    eur: { monthly: ["€53.95", "Billed monthly"], quarterly: ["€53.95", "€161.85 billed quarterly"], semiannually: ["€51.25", "€307.51 billed semiannually"], annually: ["€48.56", "€582.66 billed annually"] },
    gbp: { monthly: ["£51.50", "Billed monthly"], quarterly: ["£51.50", "£154.50 billed quarterly"], semiannually: ["£48.93", "£293.55 billed semiannually"], annually: ["£46.35", "£556.20 billed annually"] },
    usd: { monthly: ["$60.95", "Billed monthly"], quarterly: ["$60.95", "$182.85 billed quarterly"], semiannually: ["$57.90", "$347.41 billed semiannually"], annually: ["$54.86", "$658.26 billed annually"] },
  },
};
