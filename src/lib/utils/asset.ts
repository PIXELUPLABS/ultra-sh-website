/** The site's base path ("" locally, "/ultra-sh-website" on GitHub Pages); see next.config.ts. */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Public URL of a file in public/assets. */
export const asset = (path: string): string => `${BASE_PATH}/assets/${path}`;

/** Public URL of an image in public/assets/img. */
export const img = (path: string): string => asset(`img/${path}`);
