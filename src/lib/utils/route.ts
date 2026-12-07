import { BASE_PATH, TRAILING_SLASH } from "./base-path";

/**
 * URL of a page of the site ("/", "/contact", "/#calculator"), with the base path in front (and a trailing
 * slash in the static export). In-page anchors ("#form") and absolute URLs (mailto:, https:) are returned
 * as they are.
 */
export function route(href: string): string {
  if (!href.startsWith("/")) return href;
  const hash = href.indexOf("#");
  let path = hash === -1 ? href : href.slice(0, hash);
  const anchor = hash === -1 ? "" : href.slice(hash);
  if (TRAILING_SLASH && !path.endsWith("/")) path += "/";
  return `${BASE_PATH}${path}${anchor}`;
}
