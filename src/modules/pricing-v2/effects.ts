import type { EffectScope } from "@/lib/effects/effect-scope";

/**
 * The sizes' Per hour | Per month switch: it brings the chosen price column forward in the table and lets the other
 * one recede (styles/pricing.css, [data-view]). The table opens as drawn, neither column set back.
 */
export function initSizesView(scope: EffectScope): void {
  const root = document.querySelector<HTMLElement>("[data-sizes]");
  if (!root) return;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-sizes-view]")];
  buttons.forEach((b) =>
    scope.on(b, "click", () => {
      buttons.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      root.dataset.view = b.dataset.sizesView;
    }),
  );
  scope.add(() => {
    delete root.dataset.view;
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === 0)));
  });
}

/** The balance's top-up amounts (one chosen at a time) and its Auto top-up toggle: a picture of the dashboard's control. */
export function initTopUp(scope: EffectScope): void {
  const root = document.querySelector<HTMLElement>("[data-top-up]");
  if (!root) return;
  const amounts = [...root.querySelectorAll<HTMLButtonElement>("[data-top-up-amount]")];
  const auto = root.querySelector<HTMLButtonElement>("[data-top-up-auto]");
  amounts.forEach((b) => scope.on(b, "click", () => amounts.forEach((o) => o.setAttribute("aria-pressed", String(o === b)))));
  if (auto) scope.on(auto, "click", () => auto.setAttribute("aria-checked", String(auto.getAttribute("aria-checked") !== "true")));
  scope.add(() => {
    amounts.forEach((b, i) => b.setAttribute("aria-pressed", String(i === 0)));
    auto?.setAttribute("aria-checked", "true");
  });
}
