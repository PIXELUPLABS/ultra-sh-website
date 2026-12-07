export const PRICES_COPY = {
  eyebrow: "Compare prices",
  text: "Every provider here lists a price for a sandbox with 2 vCPU and 4 GB of memory. Side by side, Ultra.sh costs about a tenth of the typical rate. No setup fees and no scalability tax.",
  label: "Ultra.sh / 2 vCPU · 4 GB",
  figure: "$0.0151",
  per: "An hour",
  median: "The median of the other eight providers is $0.173 an hour, about 11 times more.",
  cta: { label: "Create a sandbox", href: "/#pricing" },
  columns: ["Provider", "Per hour", "Running 24/7 for a month", "Compared with Ultra.sh"],
  pause: "That is before pausing. A paused Ultra.sh sandbox stops compute billing and costs only its disk.",
  footnote:
    "Public list prices in USD for 2 vCPU and 4 GB of memory, checked on 23 November 2026 on each provider’s pricing page. Plan fees, credits and taxes are excluded. Cloudflare and Vercel bill CPU only while it is busy and are shown at full CPU use. Blaxel prices by memory alone. Some providers sell memory in GiB; Ultra.sh sizes use 1 GB = 1,024 MB. Ultra.sh includes 40 GB of disk; disk is priced differently elsewhere. Monthly figures assume 730 hours.",
} as const;

export interface PriceRow {
  name: string;
  hourly: string;
  monthly: string;
  /** the bar's fill, in px of its 194px track as drawn */
  bar: number;
  times: string;
  ultra?: boolean;
}

export const PRICE_ROWS: PriceRow[] = [
  { name: "Ultra.sh", hourly: "$0.0151", monthly: "$11", bar: 9, times: "—", ultra: true },
  { name: "boat", hourly: "$0.018", monthly: "$13", bar: 10, times: "1.2×" },
  { name: "E2B", hourly: "$0.166", monthly: "$121", bar: 94, times: "11×" },
  { name: "Daytona", hourly: "$0.166", monthly: "$121", bar: 94, times: "11×" },
  { name: "Blaxel", hourly: "$0.166", monthly: "$121", bar: 94, times: "11×" },
  { name: "Cloudflare Containers", hourly: "$0.180", monthly: "$131", bar: 102, times: "12×" },
  { name: "Modal", hourly: "$0.238", monthly: "$174", bar: 136, times: "16×" },
  { name: "Runloop", hourly: "$0.317", monthly: "$231", bar: 180, times: "21×" },
  { name: "Vercel Sandbox", hourly: "$0.341", monthly: "$249", bar: 194, times: "23×" },
];
