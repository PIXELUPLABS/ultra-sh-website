/* The archive's first page, as in the design. Each card's illustration is its Figma export; the small mono
   tag is drawn over it at the design's position (in px of the 322 × 204 frame). The topic of each post is
   not in the design: it decides which posts each topic filter shows (see build-reports/blog.md). */

export interface Post {
  id: string;
  title: string;
  summary: string;
  /** shown as written ("Nov 12, 2026"), and as an ISO date for <time> */
  date: string;
  iso: string;
  topic: string;
  image: string;
  tag: { text: string; x: number; y: number };
}

export const POSTS: Post[] = [
  {
    id: "cold-starts", title: "Cold starts across eight sandbox providers", date: "Nov 12, 2026", iso: "2026-11-12", topic: "benchmarks",
    summary: "We booted thousands of sandboxes on every major provider and timed the first command.",
    image: "blog/card-cold-starts.svg", tag: { text: "8 providers", x: 169, y: 176 },
  },
  {
    id: "fork", title: "Fork a running sandbox in one call", date: "Nov 06, 2026", iso: "2026-11-06", topic: "product",
    summary: "Copy memory, disk and processes into a new microVM and let two agents try different paths.",
    image: "blog/card-fork.svg", tag: { text: "Fork · Active", x: 218, y: 164 },
  },
  {
    id: "pause-resume", title: "Pause and resume without losing state", date: "Oct 30, 2026", iso: "2026-10-30", topic: "engineering",
    summary: "How we snapshot memory and running processes so an agent picks up where it stopped.",
    image: "blog/card-pause-resume.svg", tag: { text: "Paused", x: 181, y: 20 },
  },
  {
    id: "singapore", title: "Ultra is now live in Singapore", date: "Oct 22, 2026", iso: "2026-10-22", topic: "company",
    summary: "Our fifth city brings sandboxes closer to users in Asia, on servers we own and run.",
    image: "blog/card-singapore.svg", tag: { text: "SIN · Live", x: 185, y: 20 },
  },
  {
    id: "pricing", title: "How we priced a sandbox at $0.0151 an hour", date: "Oct 15, 2026", iso: "2026-10-15", topic: "company",
    summary: "Owning the hardware changes the math. What goes into a bill that runs by the second.",
    image: "blog/card-pricing.svg", tag: { text: "$0.0151 / hr", x: 175, y: 19 },
  },
  {
    id: "ddos", title: "DDoS mitigation, in line on our own network", date: "Oct 08, 2026", iso: "2026-10-08", topic: "engineering",
    summary: "Filtering at the edge of our network so a noisy neighbour never reaches your sandbox.",
    image: "blog/card-ddos.svg", tag: { text: "Dropped", x: 90, y: 163 },
  },
  {
    id: "coding-agent", title: "Give your coding agent a full computer", date: "Oct 01, 2026", iso: "2026-10-01", topic: "guides",
    summary: "Install the CLI, create a sandbox and give your agent a shell, a browser and a disk.",
    image: "blog/card-coding-agent.svg", tag: { text: "Shell", x: 190, y: 20 },
  },
  {
    id: "snapshots", title: "Snapshots are here", date: "Sep 24, 2026", iso: "2026-09-24", topic: "product",
    summary: "Save a sandbox at any point and start new ones from it. Made for evals and retries.",
    image: "blog/card-snapshots.svg", tag: { text: "Snapshot_03", x: 208, y: 20 },
  },
  {
    id: "changelog-september", title: "Changelog: September 2026", date: "Sep 17, 2026", iso: "2026-09-17", topic: "changelog",
    summary: "Usage alerts, faster disk attach, a new status page and smaller fixes across the CLI.",
    image: "blog/card-changelog-september.svg", tag: { text: "Changelog", x: 63, y: 176 },
  },
];
