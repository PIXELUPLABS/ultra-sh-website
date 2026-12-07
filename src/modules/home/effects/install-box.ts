import type { EffectScope } from "@/lib/effects/effect-scope";
import { HERO } from "../data/hero";

/**
 * The hero's install box: the OS tabs (click, or the arrow keys once one has focus) and Copy, which puts
 * the command on the clipboard and says so for a moment.
 */
export function initInstallBox(scope: EffectScope): void {
  const box = document.querySelector<HTMLElement>("[data-install]");
  if (!box) return;
  const tabs = [...box.querySelectorAll<HTMLButtonElement>("[data-install-tab]")];
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    scope.on(t, "click", () => select(i));
    scope.on(t, "keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      select((i + d + tabs.length) % tabs.length, true);
    });
  });

  const copy = box.querySelector<HTMLButtonElement>("[data-install-copy]");
  const command = box.querySelector<HTMLElement>("[data-install-command]");
  if (!copy || !command) return;
  let timer = 0;
  scope.add(() => window.clearTimeout(timer));
  scope.on(copy, "click", async () => {
    try {
      await navigator.clipboard.writeText(command.textContent ?? "");
    } catch {
      // no clipboard access (an insecure page, or refused): select the command so it can be copied by hand
      const range = document.createRange();
      range.selectNodeContents(command);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      return;
    }
    copy.textContent = HERO.install.copied;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => (copy.textContent = HERO.install.copy), 1600);
  });
}
