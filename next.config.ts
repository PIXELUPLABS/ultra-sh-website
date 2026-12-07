import type { NextConfig } from "next";

/* GitHub Pages: the deploy workflow sets PAGES_BASE_PATH (e.g. "/ultra-sh-website"), and the site is
   built as static files under that path (out/). Locally it's unset: `npm run dev` and `npm start` serve
   the site at the root as usual. */
const pagesBasePath = process.env.PAGES_BASE_PATH;
const basePath = pagesBasePath ?? "";

const nextConfig: NextConfig = {
  // trailingSlash: each page is written as <page>/index.html, which static hosts serve at /<page>/ (a bare
  // contact.html sat beside a contact/ folder of route data, and the folder won)
  ...(pagesBasePath !== undefined && { output: "export", basePath, trailingSlash: true }),
  // read by lib/utils/asset.ts, so files in public/ get the same prefix
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_TRAILING_SLASH: pagesBasePath !== undefined ? "1" : "" },
  experimental: {
    // one small stylesheet for a one-page site: inlined in <head>, it arrives with the HTML instead of
    // blocking the first paint on a second request
    inlineCss: true,
  },
};

export default nextConfig;
