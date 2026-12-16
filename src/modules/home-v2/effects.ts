import type { EffectScope } from "@/lib/effects/effect-scope";
import { EXPO } from "@/lib/motion/eases";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn, scrambleOnce } from "@/lib/motion/scramble";
import { splitWords } from "@/lib/motion/split-words";

/** How long the intro waits for the fonts before playing anyway (ms), as the page's own reveal does. */
const FONT_WAIT = 1500;
/** How long the install command takes to decode as the page opens (s). */
const COMMAND_DECODE = 2.6;

/**
 * The hero's intro as the page first opens, as on the first home page (modules/home/effects/hero-intro.ts): the
 * headline rises out of its mask word by word, the lime strip at the right draws down, and the sandbox's
 * status lines and the install command decode. Until the fonts are in these wait hidden (html.is-loading,
 * styles/home.css), so nothing shows and then jumps. With reduced motion the hero shows as it is.
 */
export function initHeroIntro(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const hero = document.querySelector<HTMLElement>(".hv-hero");
  const title = hero?.querySelector<HTMLElement>(".hv-hero__title");
  const strip = hero?.querySelector<HTMLElement>(".hv-hero__strip");
  if (!hero || !title) return;

  // the start pose, set before the page shows: words below their masks, the strip undrawn, labels blank
  const { words, revert } = splitWords(title);
  scope.add(revert);
  const labels = [...hero.querySelectorAll<HTMLElement>(".hv-mono-status span")];
  const command = hero.querySelector<HTMLElement>("[data-install-command]");
  labels.forEach((el) => {
    el.dataset.originalText ??= el.textContent ?? "";
    el.textContent = " ";
  });
  // the install command keeps its line (a no-break space) until it morphs in
  const decoded = command ? [command, ...labels] : labels;
  if (command) {
    command.dataset.originalText ??= command.textContent ?? "";
    command.textContent = "\u00a0";
  }
  scope.add(() =>
    decoded.forEach((el) => {
      el.textContent = el.dataset.originalText ?? el.textContent;
      delete el.dataset.originalText;
    }),
  );
  const tl = gsap.timeline({ paused: true, defaults: { ease: EXPO } });
  tl.fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1.4, stagger: 0.04 }, 0.1);
  if (strip) tl.fromTo(strip, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 1.2, ease: "expo.inOut" }, 0.15);
  tl.add(scope.safe(() => labels.forEach((el, i) => scrambleIn(scope, el, 0.3 + i * 0.12))), 0.5);
  // the command decodes slower than the labels (2.6s, not 1.2s), so it reads as it forms
  if (command) tl.add(scope.safe(() => scrambleIn(scope, command, 0, COMMAND_DECODE)), 0.35);
  tl.progress(0).pause(); // render the start pose now

  let started = false;
  const start = scope.safe(() => {
    if (started) return;
    started = true;
    tl.play(0);
  });
  Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, FONT_WAIT))]).then(start);
}

/** how long each feature stays open before the list moves on by itself (ms) */
const FEATURE_TIME = 7000;

/**
 * The feature list: the open feature's line fills with lime as a progress loader, and when it is full the
 * next feature opens (after the last, the first). A click, or the arrow keys, Home and End, opens a feature
 * and starts its loader afresh. The loader runs only while the list is on screen and the page is visible;
 * with reduced motion nothing moves on by itself (the open feature's line stands full). Tabs in the ARIA
 * sense, a vertical list, so up and down move between them.
 */
export function initFeatureTabs(scope: EffectScope): void {
  const root = document.querySelector<HTMLElement>("[data-feature-tabs]");
  if (!root) return;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-feature-tab]")];
  const panels = [...root.querySelectorAll<HTMLElement>("[data-feature-panel]")];
  const list = root.querySelector<HTMLElement>(".hv-feat__side");
  const n = tabs.length;
  let current = Math.max(0, tabs.findIndex((t) => t.classList.contains("is-on")));
  let elapsed = 0, last = 0, raf = 0, inView = false;

  // the open feature's illustration: its last two terminal lines type out, then its card rises in (CSS, on
  // .is-typed). It plays when its feature opens with the section in view, or when the section comes into view
  const arts = panels.map((p) =>
    [...p.querySelectorAll<HTMLElement>("[data-type-line]")].map((line) => ({
      line,
      parts: [...line.querySelectorAll<HTMLElement>(":scope > span")].map((s) => ({ s, text: s.textContent ?? "" })),
    })),
  );
  let typeTimer = 0, played = -1;
  const armed = !scope.reduceMotion;
  // the chart hides its bars only under its own class, set here, so a page holding older script never shows a
  // chart that waits for a grow that never comes
  if (armed) root.classList.add("is-art-armed", "is-chart-armed");
  // each card's pointer and the highlight it clicks
  const pointers = panels.map((p) => ({
    el: p.querySelector<HTMLElement>(".hv-pointer"),
    card: p.querySelector<HTMLElement>(".hv-card"),
    target: p.querySelector<HTMLElement>("[data-art-target]"),
  }));
  const hidePointer = (k: number) => {
    const { el } = pointers[k];
    if (!el) return;
    el.classList.add("is-still");
    el.classList.remove("is-shown", "is-click");
  };
  /** where the pointer's tip goes on its card: into the highlight, right of its middle (as % of the card) */
  const spot = (k: number, dx = 0, dy = 0) => {
    const { card, target } = pointers[k];
    if (!card || !target) return null;
    const c = card.getBoundingClientRect(), t = target.getBoundingClientRect();
    return {
      x: ((t.left + t.width * 0.62 - c.left) / c.width) * 100 + dx,
      y: ((t.top + t.height * 0.58 - c.top) / c.height) * 100 + dy,
    };
  };
  // a card's message that types out once the card is in (the support reply): the typed part, then the rest unseen
  const replies = panels.map((p) => {
    const box = p.querySelector<HTMLElement>("[data-card-type]");
    const shown = box?.querySelector<HTMLElement>("[data-typed]");
    const rest = box?.querySelector<HTMLElement>("[data-rest]");
    return box && shown && rest ? { box, shown, rest, text: shown.textContent ?? "" } : null;
  });
  const setReply = (k: number, c: number) => {
    const r = replies[k];
    if (!r) return;
    r.shown.textContent = r.text.slice(0, c);
    r.rest.textContent = r.text.slice(c);
  };
  // a card's chart that grows in once the card is in, its numbers morphing (the dashboard's overview)
  const charts = panels.map((p) => p.querySelector<HTMLElement>("[data-card-chart]"));
  const nums = panels.map((p) => [...p.querySelectorAll<HTMLElement>("[data-card-num]")]);
  nums.flat().forEach(originalText);
  // values that read one way until the card's highlight is clicked, then morph to another (the pause card's)
  const swaps = panels.map((p) => [...p.querySelectorAll<HTMLElement>("[data-swap-after]")]);
  const setSwaps = (k: number, which: "swapBefore" | "swapAfter") =>
    swaps[k].forEach((el) => {
      gsap.killTweensOf(el);
      el.textContent = el.dataset[which] ?? "";
    });
  const fillArt = (k: number) => {
    setSwaps(k, "swapAfter");
    charts[k]?.classList.add("is-charted");
    nums[k].forEach((el) => {
      gsap.killTweensOf(el);
      el.textContent = originalText(el);
    });
    setReply(k, replies[k]?.text.length ?? 0);
    replies[k]?.box.classList.remove("is-typing");
    arts[k].forEach(({ line, parts }) => {
      line.classList.remove("is-typing");
      parts.forEach(({ s, text }) => (s.textContent = text));
    });
    panels[k].classList.add("is-typed", "is-pointed");
    hidePointer(k);
  };
  const playArt = (k: number) => {
    window.clearTimeout(typeTimer);
    played = k;
    panels.forEach((p, i) => i !== k && fillArt(i));
    panels[k].classList.remove("is-typed", "is-pointed");
    hidePointer(k);
    setReply(k, 0);
    charts[k]?.classList.remove("is-charted");
    setSwaps(k, "swapBefore");
    arts[k].forEach(({ line, parts }) => {
      line.classList.remove("is-typing");
      parts.forEach(({ s }) => (s.textContent = ""));
    });
    // one character at a time, each line in 0.9s at most (a long table row doesn't hold the card back), with a
    // short pause between the two lines; then the prompt and the card
    const steps: Array<{ run: () => void; wait: number }> = [];
    arts[k].forEach(({ line, parts }) => {
      const len = parts.reduce((n, p) => n + p.text.length, 0);
      const each = Math.min(30, Math.max(12, 900 / Math.max(1, len)));
      steps.push({ run: () => line.classList.add("is-typing"), wait: 120 });
      parts.forEach(({ s, text }) => {
        for (let c = 1; c <= text.length; c++) steps.push({ run: () => (s.textContent = text.slice(0, c)), wait: each });
      });
      steps.push({ run: () => line.classList.remove("is-typing"), wait: 0 });
    });
    // the card rises in (0.7s); then the pointer comes onto it from below right, glides to the highlight, clicks it
    steps.push({ run: () => panels[k].classList.add("is-typed"), wait: 650 });
    const { el } = pointers[k];
    if (el && pointers[k].target) {
      steps.push({
        run: () => {
          const from = spot(k, 16, 34);
          if (!from) return;
          el.style.left = `${from.x}%`;
          el.style.top = `${from.y}%`;
          void el.offsetWidth;
          el.classList.remove("is-still");
          el.classList.add("is-shown");
        },
        wait: 250,
      });
      steps.push({
        run: () => {
          const to = spot(k);
          if (!to) return;
          el.style.left = `${to.x}%`;
          el.style.top = `${to.y}%`;
        },
        wait: 820,
      });
      steps.push({
        run: () => {
          el.classList.add("is-click");
          panels[k].classList.add("is-pointed");
          // the card's values morph to what the click did, one after another, through letters in their own case
          swaps[k].forEach((s, i) => {
            const to = s.dataset.swapAfter ?? "";
            scrambleOnce(s, to, 0.1 + i * 0.12, /[a-z]/.test(to) ? "ultrash" : "ULTRASH");
          });
        },
        wait: 160,
      });
      steps.push({ run: () => el.classList.remove("is-click"), wait: 0 });
    } else {
      steps.push({ run: () => panels[k].classList.add("is-pointed"), wait: 0 });
    }
    // the card's chart grows and its numbers morph (no pointer on that card)
    if (charts[k]) {
      steps.push({
        run: () => {
          charts[k]?.classList.add("is-charted");
          nums[k].forEach((el, i) => scrambleOnce(el, originalText(el), i * 0.06, "0123456789"));
        },
        wait: 0,
      });
    }
    // the card's message types out (no pointer on that card)
    const reply = replies[k];
    if (reply) {
      steps.push({ run: () => reply.box.classList.add("is-typing"), wait: 150 });
      for (let c = 1; c <= reply.text.length; c++) steps.push({ run: () => setReply(k, c), wait: 24 });
      steps.push({ run: () => reply.box.classList.remove("is-typing"), wait: 0 });
    }
    let at = 0;
    const next = () => {
      const step = steps[at++];
      if (!step) return;
      step.run();
      typeTimer = window.setTimeout(next, step.wait);
    };
    // after the terminal has faded in
    typeTimer = window.setTimeout(next, 450);
  };
  const progress = (p: number) => tabs.forEach((t, i) => t.style.setProperty("--p", i === current ? p.toFixed(4) : "0"));
  // on phones the list is a row of chips that scrolls sideways: bring the open one into view (the row only,
  // never the page)
  const reveal = (k: number) => {
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const t = tabs[k], l = t.offsetLeft, r = l + t.offsetWidth;
    if (l < list.scrollLeft || r > list.scrollLeft + list.clientWidth) list.scrollTo({ left: l - 16, behavior: scope.reduceMotion ? "auto" : "smooth" });
  };
  const select = (k: number, focus = false) => {
    current = k;
    elapsed = 0;
    tabs.forEach((t, i) => {
      const on = i === k;
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    progress(scope.reduceMotion ? 1 : 0);
    if (armed) {
      if (inView) playArt(k);
      else played = -1;
    }
    reveal(k);
    if (focus) tabs[k].focus();
  };

  const tick = (now: number) => {
    // real time, so a slow frame rate doesn't slow the loader; a gap over a second (a stall) counts as one
    elapsed += Math.min(1000, now - (last || now));
    last = now;
    if (elapsed >= FEATURE_TIME) select((current + 1) % n);
    progress(elapsed / FEATURE_TIME);
    raf = requestAnimationFrame(tick);
  };
  const run = () => {
    const go = inView && !document.hidden && !scope.reduceMotion;
    if (go && !raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    } else if (!go && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  scope.add(() => {
    window.clearTimeout(typeTimer);
    panels.forEach((_, i) => fillArt(i));
    root.classList.remove("is-art-armed", "is-chart-armed");
    cancelAnimationFrame(raf);
    tabs.forEach((t) => t.style.removeProperty("--p"));
  });

  tabs.forEach((t, i) => {
    scope.on(t, "click", () => select(i));
    scope.on(t, "keydown", (e) => {
      const k = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[(e as KeyboardEvent).key];
      if (k === undefined) return;
      e.preventDefault();
      select((k + n) % n, true);
    });
  });
  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (armed && inView && played !== current) playArt(current);
      run();
    }, { threshold: 0.25 });
    io.observe(root);
    scope.add(() => io.disconnect());
  } else {
    inView = true;
  }
  scope.on(document, "visibilitychange", run);
  select(current);
  run();
}

/** The price table's bars grow from nothing as it comes into view, one row after another (CSS does the motion). */
export function initPriceBars(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const table = document.querySelector<HTMLElement>("[data-price-bars]");
  if (!table) return;
  table.classList.add("is-armed");
  scope.add(() => table.classList.remove("is-armed", "is-grown"));
  ScrollTrigger.create({ trigger: table, start: "top 80%", once: true, onEnter: scope.safe(() => table.classList.add("is-grown")) });
}

/**
 * The cream corner at the bottom-left of the features section (the compare section reaching up into it) slides in
 * from the left, from beyond the window's edge, as it comes into view; back out if the page scrolls up past it.
 * The motion is CSS (styles/home.css): armed here (out of view), .is-in brings it in. With reduced motion it
 * simply stands in place.
 */
export function initNotchSlide(scope: EffectScope): void {
  if (!scope.motion) return;
  document.querySelectorAll<HTMLElement>("[data-notch-slide]").forEach((el) => {
    el.classList.add("is-armed");
    const st = ScrollTrigger.create({
      trigger: el, start: "top 92%",
      onEnter: () => el.classList.add("is-in"),
      onLeaveBack: () => el.classList.remove("is-in"),
    });
    scope.add(() => {
      st.kill();
      el.classList.remove("is-armed", "is-in");
    });
  });
}
