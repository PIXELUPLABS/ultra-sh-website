export const matches = (query: string): boolean => window.matchMedia(query).matches;

export const prefersReducedMotion = (): boolean => matches("(prefers-reduced-motion: reduce)");

/** Any mouse or trackpad, so touch-screen laptops count too. */
export const hasFinePointer = (): boolean => matches("(any-pointer: fine)");
