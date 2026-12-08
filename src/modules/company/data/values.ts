export interface Value {
  number: string;
  title: string;
  text: string;
  image: string;
  /** the illustration's mono labels, at their design positions (px of the 322 × 268 frame) */
  tags: { text: string; x: number; y: number }[];
}

export const VALUES_COPY = {
  eyebrow: "Values",
  text: "Three promises we make to every customer, on every plan.",
  included: "Included on every plan",
} as const;

export const VALUES: Value[] = [
  {
    number: "01", title: "Dedicated resources", image: "company/value-dedicated.svg",
    text: "Your plan's RAM stays reserved for your server, on AMD EPYC CPUs and NVMe.",
    tags: [{ text: "EPYC CPU", x: 110, y: 21 }, { text: "RAM · Reserved", x: 171, y: 230 }],
  },
  {
    number: "02", title: "Predictable pricing", image: "company/value-pricing.svg",
    text: "No overage fees. Use up your traffic and the line slows to 10 Mbps until the 1st.",
    tags: [{ text: "Flat monthly", x: 168, y: 20 }, { text: "10 Mbps after cap", x: 88, y: 238 }],
  },
  {
    number: "03", title: "Human support", image: "company/value-support.svg",
    text: "Real people answer tickets around the clock, with a one-hour reply target.",
    tags: [{ text: "A person · 24/7", x: 171, y: 10 }, { text: "Ticket", x: 194, y: 248 }],
  },
];

export const NETWORK = {
  label: "Our network",
  cities: "Dallas, Los Angeles, New York, Amsterdam and Singapore on one network.",
  title: "Our own network, with DDoS mitigation in line.",
  text: "Attack traffic is dropped on our network before it reaches your server, and 3 Tbps+ of capacity leaves room for spikes.",
  cta: { label: "View network status", href: "/" },
  /* animated (lib/effects/iso-art.ts): loads as this image, then assembles in view */
  image: { src: "company/network.svg", width: 347, height: 399 },
} as const;
