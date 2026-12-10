import type { EffectScope } from "@/lib/effects/effect-scope";

/**
 * A subtle click on every button: the site's buttons (.btn), the nav's links, call to action and logo, the phone
 * menu's rows, and every <button> (tabs, Copy, filters, pagination, the menu toggle). Synthesised with Web Audio
 * (a short band-passed noise tick over a falling sine), so there is no file to load; the audio context starts on
 * the first press, which counts as the user's gesture.
 */
const SELECTOR = [
  "button",
  "[role='button']",
  "input[type='submit']",
  ".btn",
  ".nav__link",
  ".nav__cta",
  ".nav__logo",
  ".nav-m a",
  "[data-click-sound]",
].join(", ");

/** Overall loudness (0–1): kept low, the click should be felt more than heard. */
const VOLUME = 0.22;

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

function audio(): AudioContext | null {
  if (ctx) return ctx;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  // 40ms of white noise, made once
  noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.04), ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return ctx;
}

function play() {
  const ac = audio();
  if (!ac || !noise) return;
  if (ac.state === "suspended") void ac.resume();
  const t = ac.currentTime + 0.002;

  const out = ac.createGain();
  out.gain.value = VOLUME;
  out.connect(ac.destination);

  // the tick: a very short band of noise, like a key's contact
  const src = ac.createBufferSource();
  src.buffer = noise;
  const band = ac.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 2600;
  band.Q.value = 1.1;
  const tickEnv = ac.createGain();
  tickEnv.gain.setValueAtTime(0.0001, t);
  tickEnv.gain.exponentialRampToValueAtTime(0.55, t + 0.0015);
  tickEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
  src.connect(band).connect(tickEnv).connect(out);
  src.start(t);
  src.stop(t + 0.04);

  // the body: a soft falling tone under it, so it reads as a click rather than static
  const osc = ac.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(1400, t);
  osc.frequency.exponentialRampToValueAtTime(520, t + 0.035);
  const toneEnv = ac.createGain();
  toneEnv.gain.setValueAtTime(0.0001, t);
  toneEnv.gain.exponentialRampToValueAtTime(0.18, t + 0.002);
  toneEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
  osc.connect(toneEnv).connect(out);
  osc.start(t);
  osc.stop(t + 0.05);

  osc.onended = () => out.disconnect();
}

function target(e: Event): Element | null {
  const el = e.target instanceof Element ? e.target.closest(SELECTOR) : null;
  if (!el || el.closest("[data-no-click-sound]")) return null;
  if (el.matches(":disabled, [aria-disabled='true']")) return null;
  return el;
}

export function initClickSound(scope: EffectScope) {
  // a mouse or pen clicks as the button goes down; a touch only once it's a tap (not the start of a scroll), and
  // the keyboard (Enter, Space) on the click it makes
  let pressed: Element | null = null;
  scope.on(document, "pointerdown", (e: PointerEvent) => {
    if (e.button !== 0 || e.pointerType === "touch") return;
    pressed = target(e);
    if (pressed) play();
  });
  scope.on(document, "click", (e: MouseEvent) => {
    const el = target(e);
    if (!el) return;
    if (el === pressed) {
      pressed = null;
      return;
    }
    pressed = null;
    play();
  });
}
