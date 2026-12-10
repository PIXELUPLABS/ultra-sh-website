import type { EffectScope } from "@/lib/effects/effect-scope";
import { gsap } from "@/lib/motion/gsap";

export interface SliderController {
  input: HTMLInputElement;
  /** show the input's current value: eased onto its stop, or at once (`instant`) */
  sync(instant?: boolean): void;
}

interface SliderOptions {
  /** the figure beside the slider for a value */
  format(v: number): string;
  /** the value changed (keyboard, click or drag) */
  onChange(v: number): void;
}

/**
 * One calculator slider. The drawn playhead (--p) is kept apart from the value: while dragging it follows
 * the pointer 1:1 and the value snaps to the nearest stop underneath; on release, a click or a key it
 * eases onto the stop. The native range input stays for keyboard and screen readers.
 */
export function createCalculatorSlider(scope: EffectScope, wrap: HTMLElement, { format, onChange }: SliderOptions): SliderController {
  const input = wrap.querySelector("input")!;
  const ctl = wrap.querySelector<HTMLElement>(".slider__ctl")!;
  const track = wrap.querySelector<HTMLElement>(".slider__track")!;
  const outEl = wrap.querySelector<HTMLElement>(".slider__out")!;
  const head = wrap.querySelector<HTMLElement>(".slider__head");
  const marks = [...wrap.querySelectorAll<HTMLElement>(".slider__lbls i")];
  const min = +input.min, max = +input.max;
  const pOf = (v: number) => (v - min) / (max - min);

  // --wh: the track's width in px (--w can be a % on narrow screens; see the playhead's CSS)
  const setW = () => ctl.style.setProperty("--wh", `${track.getBoundingClientRect().width.toFixed(2)}px`);
  setW();
  scope.on(window, "resize", setW);

  const view = { p: pOf(+input.value) };
  const draw = () => ctl.style.setProperty("--p", view.p.toFixed(4));
  const settleTo = (p: number, dur = 0.45): void => {
    if (scope.motion) gsap.to(view, { p, duration: dur, ease: "power3.out", overwrite: true, onUpdate: draw });
    else {
      view.p = p;
      draw();
    }
  };
  const settle = scope.safe(settleTo);

  // a subtle buzz as the value steps to the next stop: the playhead shivers ~1px (its own `translate`, which
  // composes with the transform that places it) and, where the device allows it (Android), a 4ms haptic tick.
  // At most one every 45ms, so a fast drag across many stops ticks rather than rattles
  let lastBuzz = 0;
  const buzz = () => {
    const now = performance.now();
    if (now - lastBuzz < 45) return;
    lastBuzz = now;
    try {
      navigator.vibrate?.(4);
    } catch {
      /* not allowed (no gesture yet, or blocked) */
    }
    if (!scope.motion || !head?.animate) return;
    head.animate(
      [{ translate: "0 0" }, { translate: "0.06rem -0.1rem" }, { translate: "-0.06rem 0.1rem" }, { translate: "0.04rem -0.05rem" }, { translate: "0 0" }],
      { duration: 140, easing: "linear" },
    );
  };
  const commit = (v: number) => {
    input.value = String(v);
    const text = format(v);
    outEl.textContent = text;
    input.setAttribute("aria-valuetext", text);
    // the scale mark nearest the value reads in full black
    const p = pOf(v);
    let best: HTMLElement | null = null, bd = Infinity;
    marks.forEach((l) => {
      const d = Math.abs(parseFloat(l.style.getPropertyValue("--x")) - p);
      if (d < bd) {
        bd = d;
        best = l;
      }
    });
    marks.forEach((l) => l.classList.toggle("is-on", l === best));
  };
  const sync = (instant?: boolean) => {
    commit(+input.value);
    if (instant === true) {
      if (scope.motion) gsap.killTweensOf(view);
      view.p = pOf(+input.value);
      draw();
    } else settle(pOf(+input.value));
  };
  sync(true);

  scope.on(input, "input", () => {
    // keyboard
    sync();
    buzz();
    onChange(+input.value);
  });
  // keyboard focus mark: only after a key press here, cleared by the pointer or on leaving
  scope.on(input, "keydown", () => wrap.classList.add("is-kb"));
  scope.on(input, "blur", () => wrap.classList.remove("is-kb"));
  scope.add(() => wrap.classList.remove("is-kb", "is-active"));

  const pAt = (e: PointerEvent) => {
    const r = track.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  };
  const snapTo = (p: number) => {
    const v = Math.round(min + p * (max - min));
    if (v !== +input.value) {
      commit(v);
      buzz();
      onChange(v);
    }
  };
  let drag: { id: number; moved: boolean } | null = null;
  scope.on(ctl, "pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    drag = { id: e.pointerId, moved: false };
    try {
      ctl.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already gone */
    }
    input.focus({ preventScroll: true });
    wrap.classList.remove("is-kb");
    wrap.classList.add("is-active");
    const p = pAt(e);
    snapTo(p);
    settle(p, 0.25); // the head slides to where you pressed
  });
  scope.on(ctl, "pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.moved = true;
    if (scope.motion) gsap.killTweensOf(view);
    view.p = pAt(e); // follows the pointer exactly
    draw();
    snapTo(view.p);
  });
  const end = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    wrap.classList.remove("is-active");
    settle(pOf(+input.value)); // eases onto the stop the value landed on
  };
  scope.on(ctl, "pointerup", end);
  scope.on(ctl, "pointercancel", end);
  scope.add(() => gsap.killTweensOf(view));

  return { input, sync };
}
