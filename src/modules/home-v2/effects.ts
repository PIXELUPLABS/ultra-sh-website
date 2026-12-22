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
 * headline rises out of its mask word by word, and the sandbox's status lines and the install command decode. Until the fonts are in these wait hidden (html.is-loading,
 * styles/home.css), so nothing shows and then jumps. With reduced motion the hero shows as it is.
 */
export function initHeroIntro(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const hero = document.querySelector<HTMLElement>(".hv-hero");
  const title = hero?.querySelector<HTMLElement>(".hv-hero__title");
  if (!hero || !title) return;

  // the start pose, set before the page shows: words below their masks, labels blank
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
  const list = root.querySelector<HTMLElement>("[data-feature-list]");
  const n = tabs.length;
  let current = Math.max(0, tabs.findIndex((t) => t.classList.contains("is-on")));
  let elapsed = 0, last = 0, raf = 0, inView = false;

  // the open feature's illustration plays through the steps its stage lists (data-art-play, components/feature-art.tsx)
  // when its feature opens with the section in view, or when the section comes into view
  const all = <T extends Element = HTMLElement>(p: Element, sel: string) => [...p.querySelectorAll<T>(sel)];
  const arts = panels.map((panel) => {
    const stage = panel.querySelector<HTMLElement>("[data-art-play]");
    const reply = panel.querySelector<HTMLElement>("[data-card-type]");
    const shown = reply?.querySelector<HTMLElement>("[data-typed]"), rest = reply?.querySelector<HTMLElement>("[data-rest]");
    return {
      panel,
      stage,
      play: (stage?.dataset.artPlay ?? "").split(" "),
      lines: all(panel, "[data-type-line]").map((line) => ({ line, parts: all(line, ":scope > span").map((el) => ({ el, text: el.textContent ?? "" })) })),
      pointer: panel.querySelector<HTMLElement>(".hv-pointer"),
      target: panel.querySelector<HTMLElement>("[data-art-target]"),
      reply: reply && shown && rest ? { box: reply, shown, rest, text: shown.textContent ?? "" } : null,
      nums: all(panel, "[data-card-num]"),
      swaps: all(panel, "[data-swap-after]"),
    };
  });
  type Art = (typeof arts)[number];
  arts.forEach((a) => a.nums.forEach(originalText));
  let typeTimer = 0, played = -1;
  const armed = !scope.reduceMotion;
  if (armed) root.classList.add("is-art-armed");
  const STATES = ["is-carded", "is-pointed", "is-charted"];
  const hidePointer = ({ pointer }: Art) => {
    pointer?.classList.add("is-still");
    pointer?.classList.remove("is-shown", "is-click");
  };
  /** puts the pointer's tip in the target, right of its middle (as % of the stage), `dx` and `dy` away from it */
  const point = ({ stage, pointer, target }: Art, dx = 0, dy = 0) => {
    if (!stage || !pointer || !target) return;
    const s = stage.getBoundingClientRect(), t = target.getBoundingClientRect();
    pointer.style.left = `${((t.left + t.width * 0.62 - s.left) / s.width) * 100 + dx}%`;
    pointer.style.top = `${((t.top + t.height * 0.58 - s.top) / s.height) * 100 + dy}%`;
  };
  const setReply = ({ reply }: Art, chars: number) => {
    if (!reply) return;
    reply.shown.textContent = reply.text.slice(0, chars);
    reply.rest.textContent = reply.text.slice(chars);
  };
  const setSwaps = (a: Art, which: "swapBefore" | "swapAfter") =>
    a.swaps.forEach((el) => {
      gsap.killTweensOf(el);
      el.textContent = el.dataset[which] ?? "";
    });
  /** the picture as drawn */
  const finish = (a: Art) => {
    setSwaps(a, "swapAfter");
    a.nums.forEach((el) => {
      gsap.killTweensOf(el);
      el.textContent = originalText(el);
    });
    setReply(a, a.reply?.text.length ?? 0);
    a.reply?.box.classList.remove("is-typing");
    a.lines.forEach(({ line, parts }) => {
      line.classList.remove("is-typing");
      parts.forEach(({ el, text }) => (el.textContent = text));
    });
    a.panel.classList.add(...STATES);
    hidePointer(a);
  };
  interface Step {
    run: () => void;
    /** ms before the next step */
    wait: number;
  }
  /** the steps of each part a stage can list */
  const PARTS: Record<string, (a: Art) => Step[]> = {
    // the small card rises in
    card: (a) => [{ run: () => a.panel.classList.add("is-carded"), wait: 600 }],
    // one character at a time, each line in 0.7s at most (less when there are many, so they all fit the feature's time)
    type: (a) =>
      a.lines.flatMap(({ line, parts }) => {
        const each = Math.min(30, Math.max(4, Math.min(700, 2600 / a.lines.length) / Math.max(1, parts.reduce((sum, p) => sum + p.text.length, 0))));
        return [
          { run: () => line.classList.add("is-typing"), wait: 90 },
          ...parts.flatMap(({ el, text }) => [...text].map((_, c) => ({ run: () => (el.textContent = text.slice(0, c + 1)), wait: each }))),
          { run: () => line.classList.remove("is-typing"), wait: 0 },
        ];
      }),
    // the pointer comes in from below right, glides to its target and clicks it; the values it changes morph
    pointer: (a) => [
      {
        run: () => {
          point(a, 9, 18);
          void a.pointer?.offsetWidth;
          a.pointer?.classList.remove("is-still");
          a.pointer?.classList.add("is-shown");
        },
        wait: 250,
      },
      { run: () => point(a), wait: 820 },
      {
        run: () => {
          a.pointer?.classList.add("is-click");
          a.panel.classList.add("is-pointed");
          a.swaps.forEach((el, i) => {
            const to = el.dataset.swapAfter ?? "";
            scrambleOnce(el, to, 0.1 + i * 0.1, "lnvxkz");
          });
        },
        wait: 160,
      },
      { run: () => a.pointer?.classList.remove("is-click"), wait: 700 },
      { run: () => a.pointer?.classList.remove("is-shown"), wait: 0 },
    ],
    // the bars fill from the floor and the numbers morph in
    chart: (a) => [
      {
        run: () => {
          a.panel.classList.add("is-charted");
          a.nums.forEach((el, i) => scrambleOnce(el, originalText(el), i * 0.06, "0123456789"));
        },
        wait: 1100,
      },
    ],
    // the support reply types out
    reply: (a) => [
      { run: () => a.reply?.box.classList.add("is-typing"), wait: 150 },
      ...[...(a.reply?.text ?? "")].map((_, c) => ({ run: () => setReply(a, c + 1), wait: 22 })),
      { run: () => a.reply?.box.classList.remove("is-typing"), wait: 150 },
    ],
  };
  const playArt = (k: number) => {
    window.clearTimeout(typeTimer);
    played = k;
    arts.forEach((a, i) => i !== k && finish(a));
    const a = arts[k];
    a.panel.classList.remove(...STATES);
    hidePointer(a);
    setReply(a, 0);
    setSwaps(a, "swapBefore");
    a.lines.forEach(({ line, parts }) => {
      line.classList.remove("is-typing");
      parts.forEach(({ el }) => (el.textContent = ""));
    });
    const steps = a.play.flatMap((part) => PARTS[part]?.(a) ?? []);
    // the states no step of this picture sets
    steps.push({ run: () => a.panel.classList.add(...STATES), wait: 0 });
    let at = 0;
    const next = () => {
      const step = steps[at++];
      if (!step) return;
      step.run();
      typeTimer = window.setTimeout(next, step.wait);
    };
    // after the window has faded in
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
    arts.forEach(finish);
    root.classList.remove("is-art-armed");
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

/**
 * The switch over the price table ("Per hour" | "Running 24/7 for a month"): the figure beside the table morphs to its
 * reading for that view (its sentence simply changes).
 */
export function initPriceSwitch(scope: EffectScope): void {
  const root = document.querySelector<HTMLElement>("[data-price-switch]");
  if (!root) return;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-price-view]")];
  const values = [...root.querySelectorAll<HTMLElement>("[data-price-value]")];
  const show = (view: string, morph: boolean) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.priceView === view)));
    values.forEach((el) => {
      const to = (view === "1" ? el.dataset.month : el.dataset.hour) ?? "";
      gsap.killTweensOf(el);
      if (morph && !scope.reduceMotion && el.dataset.priceValue !== "text") scrambleOnce(el, to, 0, /\d/.test(to[1] ?? "") ? "0123456789" : "lnvxkz");
      else el.textContent = to;
    });
  };
  buttons.forEach((b) =>
    scope.on(b, "click", () => {
      if (b.getAttribute("aria-pressed") !== "true") show(b.dataset.priceView ?? "0", true);
    }),
  );
  scope.add(() => show("0", false));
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
 * The cream corners where the pricing section reaches into the black ones around it (components/corner.tsx) slide in
 * from the left, from beyond the window's edge, as each comes into view; back out if the page scrolls up past it.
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
