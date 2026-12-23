/**
 * Whether a text should be left as it is: on a page marked [data-still-start], one that is on screen (or already
 * scrolled past) as the page opens or reloads doesn't play its entrance; the ones further down still do.
 */
export function startsStill(el: Element): boolean {
  return !!el.closest("[data-still-start]") && el.getBoundingClientRect().top < window.innerHeight;
}
