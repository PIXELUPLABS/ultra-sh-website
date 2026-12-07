/** Public URL of a file in public/assets. */
export const asset = (path: string): string => `/assets/${path}`;

/** Public URL of an image in public/assets/img. */
export const img = (path: string): string => asset(`img/${path}`);
