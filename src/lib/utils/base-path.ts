/** The site's base path: "" locally, "/ultra-sh-website" on GitHub Pages (see next.config.ts). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Whether page URLs end in "/" (the static export for GitHub Pages writes each page as <page>/index.html). */
export const TRAILING_SLASH = process.env.NEXT_PUBLIC_TRAILING_SLASH === "1";
