/** The featured post at the top of the blog. */
export const FEATURED = {
  eyebrow: "Featured",
  title: "Why we built our own cloud for AI agents",
  summary: "We tried renting compute. Then we bought servers, racked them in five cities and wrote the scheduler ourselves. Here is what that bought our users.",
  meta: [
    { label: "Author", value: "Ultra team" },
    { label: "Published", value: "Nov 18, 2026" },
    { label: "Read time", value: "8 min" },
  ],
  cta: "Read article",
  image: { svg: "blog/featured-servers.svg", src: "blog/featured-servers.webp", src1x: "blog/featured-servers-1x.webp", width: 1392, height: 1008 },
} as const;
