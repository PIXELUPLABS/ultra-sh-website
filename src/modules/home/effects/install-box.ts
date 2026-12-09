import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { gsap } from "@/lib/motion/gsap";
import { originalText, scrambleOnce } from "@/lib/motion/scramble";
import { HERO } from "../data/hero";

/**
 * The hero's install box: the OS tabs (click, or the arrow keys once one has focus) and Copy, which puts
 * the command on the clipboard and says so for a moment. The command morphs (re-scrambles to itself) when a
 * tab changes and when the pointer comes onto it.
 */
export function initInstallBox(scope: EffectScope): void {
  const box = document.querySelector<HTMLElement>("[data-install]");
  if (!box) return;
  const tabs = [...box.querySelectorAll<HTMLButtonElement>("[data-install-tab]")];
  const command = box.querySelector<HTMLElement>("[data-install-command]");
  const morph = scope.safe(() => {
    if (command && !scope.reduceMotion) scrambleOnce(command, originalText(command));
  });
  const select = (i: number, focus = false) => {
    if (!tabs[i].classList.contains("is-on")) morph();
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

  const line = command?.closest<HTMLElement>(".hp-install__line");
  if (line && hasFinePointer()) scope.on(line, "mouseenter", morph);

  const copy = box.querySelector<HTMLButtonElement>("[data-install-copy]");
  // the label inside it (the button also holds the hover's lime fill)
  const label = copy?.querySelector<HTMLElement>("[data-install-copy-label]");
  if (!copy || !label || !command) return;
  const say = (text: string) => {
    gsap.killTweensOf(label); // a hover scramble still running would write "Copy" back over it
    label.textContent = text;
    label.dataset.originalText = text;
  };
  let timer = 0;
  scope.add(() => window.clearTimeout(timer));
  scope.on(copy, "click", async () => {
    try {
      // the authored command, not whatever a morph shows at this moment
      await navigator.clipboard.writeText(originalText(command));
    } catch {
      // no clipboard access (an insecure page, or refused): select the command so it can be copied by hand
      const range = document.createRange();
      range.selectNodeContents(command);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      return;
    }
    say(HERO.install.copied);
    window.clearTimeout(timer);
    timer = window.setTimeout(() => say(HERO.install.copy), 1600);
  });
}
