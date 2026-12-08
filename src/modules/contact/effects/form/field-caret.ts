import type { EffectScope } from "@/lib/effects/effect-scope";

type Field = HTMLInputElement | HTMLTextAreaElement;

/** Computed styles a mirror copies, so its text lays out exactly as the field's. */
const MIRRORED = [
  "fontFamily", "fontSize", "fontWeight", "fontStyle", "letterSpacing", "lineHeight", "textTransform", "wordSpacing",
  "textIndent", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "borderTopWidth", "borderRightWidth",
  "borderBottomWidth", "borderLeftWidth", "boxSizing", "tabSize",
] as const;

/**
 * A wider caret for the form's text fields (CSS can colour the caret but not size it): the native caret is
 * made transparent and a lime bar is drawn at the insertion point instead, blinking, found with a hidden
 * mirror of the field's text. It shows only while the field has focus and nothing is selected (a selection
 * shows as usual). Without this effect the native lime caret stays.
 */
export function initFieldCaret(scope: EffectScope): void {
  const fields = [...document.querySelectorAll<Field>(".cform input.cfield__input, .cform textarea.cfield__input")];
  if (!fields.length) return;

  const mirror = document.createElement("div");
  mirror.setAttribute("aria-hidden", "true");
  mirror.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;overflow:hidden;";
  const marker = document.createElement("span");
  document.body.append(mirror);
  scope.add(() => mirror.remove());

  fields.forEach((field) => {
    const box = field.closest<HTMLElement>(".cfield__box");
    if (!box) return;
    const caret = document.createElement("span");
    caret.className = "cfield__caret";
    caret.setAttribute("aria-hidden", "true");
    box.append(caret);
    box.classList.add("has-caret");
    scope.add(() => {
      caret.remove();
      box.classList.remove("has-caret");
    });

    const area = field instanceof HTMLTextAreaElement;
    let raf = 0;
    const place = () => {
      raf = 0;
      const pos = field.selectionStart ?? 0;
      const on = document.activeElement === field && pos === field.selectionEnd;
      caret.classList.toggle("is-on", on);
      if (!on) return;
      // lay the text before the caret out like the field's, then read where it ends
      const cs = getComputedStyle(field);
      MIRRORED.forEach((k) => (mirror.style[k] = cs[k]));
      mirror.style.width = `${field.clientWidth}px`;
      mirror.style.whiteSpace = area ? "pre-wrap" : "pre";
      mirror.style.overflowWrap = area ? "break-word" : "normal";
      mirror.textContent = field.value.slice(0, pos);
      marker.textContent = "​";
      mirror.append(marker);
      const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.3;
      const x = field.offsetLeft + marker.offsetLeft - field.scrollLeft;
      const y = area ? field.offsetTop + marker.offsetTop - field.scrollTop : field.offsetTop + (field.offsetHeight - lh) / 2;
      // hidden once scrolled out of the field's own box
      const out = x < field.offsetLeft - 1 || x > field.offsetLeft + field.clientWidth + 1 || (area && (y < field.offsetTop - 1 || y + lh > field.offsetTop + field.clientHeight + 1));
      caret.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
      caret.style.height = `${lh.toFixed(2)}px`;
      caret.style.visibility = out ? "hidden" : "";
      // typing or moving restarts the blink, so the bar stays solid while you type
      caret.classList.remove("is-blink");
      void caret.offsetWidth;
      caret.classList.add("is-blink");
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(place);
    };
    scope.add(() => cancelAnimationFrame(raf));
    ["focus", "blur", "input", "keydown", "keyup", "click", "pointerup", "select", "scroll"].forEach((t) => scope.on(field, t, queue));
  });
  // arrow keys, Home/End and drag-selections move the caret without an input event
  scope.on(document, "selectionchange", () => {
    const f = document.activeElement;
    if (f && fields.includes(f as Field)) f.dispatchEvent(new Event("select"));
  });
  scope.on(window, "resize", () => {
    const f = document.activeElement;
    if (f && fields.includes(f as Field)) f.dispatchEvent(new Event("select"));
  });
}
