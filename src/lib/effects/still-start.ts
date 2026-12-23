/**
 * Whether a text should be left as it is, with no entrance. On a page marked [data-still-start], one that is on screen
 * (or already scrolled past) as the page opens or reloads; the ones further down still come in. On a page marked
 * [data-still-start="all"], every one, the footer's too.
 */
export function startsStill(el: Element): boolean {
  if (document.querySelector('[data-still-start="all"]')) return true;
  return !!el.closest("[data-still-start]") && el.getBoundingClientRect().top < window.innerHeight;
}
