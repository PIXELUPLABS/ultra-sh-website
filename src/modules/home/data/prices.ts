export const PRICES_COPY = {
  eyebrow: "Compare prices",
  text: "Every provider here lists a price for a sandbox with 2 vCPU and 4 GB of memory. Side by side, Ultra.sh costs about a tenth of the typical rate. No setup fees and no scalability tax.",
  label: "Ultra.sh / 2 vCPU · 4 GB",
  figure: "$0.0151",
  per: "An hour",
  median: "The median of the other eight providers is $0.173 an hour, about 11 times more.",
  cta: { label: "Create a sandbox", href: "/#pricing" },
  columns: ["Provider", "Per hour", "Running 24/7 for a month", "Compared with Ultra.sh"],
} as const;

export interface PriceRow {
  name: string;
  /** the provider's mark, monochrome (public/assets/img/…) */
  logo: string;
  hourly: string;
  monthly: string;
  /** the bar's fill, in px of its 194px track as drawn */
  bar: number;
  times: string;
  ultra?: boolean;
}

export const PRICE_ROWS: PriceRow[] = [
  { name: "Ultra.sh", logo: "logo-mark.svg", hourly: "$0.0151", monthly: "$11", bar: 9, times: "—", ultra: true },
  { name: "boat", logo: "home/providers/boat.png", hourly: "$0.018", monthly: "$13", bar: 10, times: "1.2×" },
  { name: "E2B", logo: "home/providers/e2b.png", hourly: "$0.166", monthly: "$121", bar: 94, times: "11×" },
  { name: "Daytona", logo: "home/providers/daytona.png", hourly: "$0.166", monthly: "$121", bar: 94, times: "11×" },
  { name: "Blaxel", logo: "home/providers/blaxel.png", hourly: "$0.166", monthly: "$121", bar: 94, times: "11×" },
  { name: "Cloudflare Containers", logo: "home/providers/cloudflare.png", hourly: "$0.180", monthly: "$131", bar: 102, times: "12×" },
  { name: "Modal", logo: "home/providers/modal.png", hourly: "$0.238", monthly: "$174", bar: 136, times: "16×" },
  { name: "Runloop", logo: "home/providers/runloop.png", hourly: "$0.317", monthly: "$231", bar: 180, times: "21×" },
  { name: "Vercel Sandbox", logo: "home/providers/vercel.png", hourly: "$0.341", monthly: "$249", bar: 194, times: "23×" },
];
