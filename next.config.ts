import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // one small stylesheet for a one-page site: inlined in <head>, it arrives with the HTML instead of
    // blocking the first paint on a second request
    inlineCss: true,
  },
};

export default nextConfig;
