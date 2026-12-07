export const WHY_COPY = {
  eyebrow: "Why Ultra.sh",
  text: "Other clouds came with startup costs and a tax on scaling. So we built our own: the fastest hardware, our own network and one low price per second, however many sandboxes you run.",
  network: ["The Ultra network", "Hosting since 2011"],
} as const;

export interface WhyStat {
  figure: string;
  label: string;
  sub: string;
  text: string;
  /** the lime card */
  glow?: boolean;
}

export const WHY_STATS: WhyStat[] = [
  { figure: "Tier-1", label: "Our own servers", sub: "and network", text: "We own the hardware and the network under your sandboxes, in multiple locations around the world. Every location is tier-1." },
  { figure: "35,000+", label: "Active customers", sub: "on the Ultra network", text: "That is how many the Ultra network serves today. Hosting since 2011.", glow: true },
  { figure: "24/7", label: "People", sub: "on duty", text: "Open a ticket from the dashboard any time and a real person picks it up." },
];
