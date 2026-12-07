/* The blog page's copy, word for word from the Figma "Blog" frame. */

export const HERO_COPY = {
  eyebrow: "Blog",
  text: "Product updates, engineering notes and benchmarks from the team building the fastest cloud computers for AI agents.",
} as const;

export const ARCHIVE_COPY = {
  eyebrow: "All posts",
  text: "Browse by topic or search the archive. New posts most weeks.",
  search: "Search posts",
  topics: "Topics",
  rss: "RSS feed",
  /** not in the design: shown when no post matches the search and topic */
  empty: "No posts match. Try another word or topic.",
} as const;

export interface Topic {
  id: string;
  label: string;
  /** the count shown beside it: the whole archive's, from the design */
  count: string;
}

export const TOPICS: Topic[] = [
  { id: "all", label: "All", count: "64" },
  { id: "product", label: "Product", count: "14" },
  { id: "engineering", label: "Engineering", count: "19" },
  { id: "benchmarks", label: "Benchmarks", count: "06" },
  { id: "guides", label: "Guides", count: "11" },
  { id: "company", label: "Company", count: "08" },
  { id: "changelog", label: "Changelog", count: "06" },
];

/** Pagination as drawn: page 1 of 8. Only page 1 exists so far (see build-reports/blog.md). */
export const PAGINATION = { current: 1, pages: ["1", "2", "3", "4", "…", "8"], previous: "Previous", next: "Next" } as const;
