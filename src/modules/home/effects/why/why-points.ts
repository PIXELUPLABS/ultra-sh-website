import type { EffectScope } from "@/lib/effects/effect-scope";
import { gsap, ScrollTrigger, SplitText } from "@/lib/motion/gsap";
import type { WhyParts, WhyPartsChannel } from "../../lib/why-parts-channel";

/* Why Ultra: three points. On desktop the section pins while you scroll through them (on tablets and
   phones its content stays on screen, sticky): each paragraph lights up char by char (webisoft
   "fadein"), the lime light in the bars below moves to the point being read, the point's part of the
   server lifts out (sent on the channel to effects/why), and once the third is lit the page scrolls
   on. */

const DIM = "#4a4a4a";
const LIT = "#ffffff";

export function initWhyPoints(scope: EffectScope, channel: WhyPartsChannel): void {
  const whyBox = document.querySelector<HTMLElement>("[data-why]");
  const why = document.querySelector<HTMLElement>(".why");
  if (!whyBox || !why) return;
  const whyTexts = [...whyBox.querySelectorAll<HTMLElement>("[data-why-text]")];
  const whyBars = [...whyBox.querySelectorAll<HTMLElement>(".why__bars i")];
  const charsOf = whyTexts.map((t) => {
    // aria "none": the words and letters stay inline, so the paragraph still reads as one text; the
    // default ("auto") put an aria-label on the <p>, which a paragraph isn't allowed to carry
    const s = new SplitText(t, { type: "words, chars", wordsClass: "wd", charsClass: "ch", tag: "span", aria: "none" });
    gsap.set([s.words, s.chars], { display: "inline" });
    return s.chars;
  });

  // the drawing's part for each point (coolers, RAM, fans), 0 → 1 as it lifts out and lights up
  const ram: Record<number, number> = { 0: 0, 1: 0, 2: 0 };
  const sendRam = () => channel.publish([ram[0], ram[1], ram[2]] as WhyParts);

  // the three points over one another, switching as the timeline runs (desktop: in the pinned section;
  // tablets and phones: in the sticky stage). Returns the timeline and an undo for the layout
  const stack = whyBox.querySelector<HTMLElement>(".why__texts")!;
  const pointsTimeline = () => {
    stack.classList.add("is-stacked");
    gsap.set(whyTexts.slice(1), { autoAlpha: 0, y: 8 });
    gsap.set(whyBars, { scaleX: 0, transformOrigin: "left center" });
    Object.assign(ram, { 0: 0, 1: 0, 2: 0 });
    // every step has explicit start and end values (fromTo): a tween that took its start from the
    // element's current state re-read it on each layout refresh, and a refresh mid-section recorded lit
    // letters as the starting colour, so a point began white (or dimmed as you scrolled)
    const tl = gsap.timeline({ defaults: { ease: "none" }, onUpdate: sendRam });
    const later = { immediateRender: false };
    whyTexts.forEach((t, i) => {
      if (i > 0) {
        // switch points as one soft crossfade: the read one drifts up and fades as the next drifts in
        // under it, the light leaves its bar to the right, its part settles back into the server, all on
        // gentle sine curves that overlap, so nothing starts or stops abruptly
        tl.fromTo(whyTexts[i - 1], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -8, duration: 0.5, ease: "sine.inOut", ...later })
          .fromTo(whyBars[i - 1], { scaleX: 1, transformOrigin: "right center" }, { scaleX: 0, duration: 0.5, ease: "sine.inOut", ...later }, "<")
          .fromTo(ram, { [i - 1]: 1 }, { [i - 1]: 0, duration: 0.6, ease: "sine.inOut", ...later }, "<")
          .fromTo(t, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "sine.inOut", ...later }, "<0.15");
      }
      tl.fromTo(whyBars[i], { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 1, ease: "sine.inOut" })
        .fromTo(charsOf[i], { color: DIM }, { color: LIT, duration: 0.25, stagger: { amount: 0.75 } }, "<")
        // this point's part lifts out and lights up
        .fromTo(ram, { [i]: 0 }, { [i]: 1, duration: 0.75, ease: "sine.inOut", ...later }, "<");
      tl.to({}, { duration: 0.35 }); // rest on the fully lit point for a moment
    });
    sendRam();
    return {
      tl,
      undo: () => {
        stack.classList.remove("is-stacked");
        gsap.set([...whyTexts, ...whyBars], { clearProps: "all" });
      },
    };
  };

  const mm = gsap.matchMedia();
  scope.add(() => mm.revert());

  mm.add("(min-width: 901px)", () => {
    const { tl, undo } = pointsTimeline();
    ScrollTrigger.create({
      // held with the window centred on the section, which CSS makes at least a window plus both cream
      // notches tall: so while it holds, only black shows, no cut at the top or bottom
      trigger: why,
      start: () => `top+=${Math.max(0, Math.round((why.offsetHeight - window.innerHeight) / 2))} top`,
      end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
      // (no invalidateOnRefresh: the timeline's values are all fixed; only start / end are re-measured)
      pin: true, scrub: 1, animation: tl,
      refreshPriority: 1, // the pin adds page height: measure it before the triggers further down
    });
    return undo;
  });

  // tablets / phones: the heading, points and drawing stay on screen (sticky, css .why--switch) for 2.2
  // screens of scrolling while the same timeline runs: the points switch in place, their parts lift in turn
  mm.add("(max-width: 900px) and (min-height: 560px)", () => {
    const stage = why.querySelector<HTMLElement>(".why__stage")!;
    why.classList.add("why--switch");
    const { tl, undo } = pointsTimeline();
    // the stage sticks with its top on the screen's top edge. On a screen shorter than it, the drawing
    // shrinks just enough for the whole block to fit (its width is --aw × the column; CSS keeps its
    // margins in proportion: the drawing's laid-out height is 0.4537 × its width); a last resort, if
    // even a much smaller drawing won't do, sticks the stage a little higher
    const fit = () => {
      why.style.removeProperty("--aw");
      const over = stage.offsetHeight - window.innerHeight;
      if (over > 0) {
        const art = why.querySelector<HTMLElement>(".why__art")!, col = stage.clientWidth;
        const aw0 = art.offsetWidth / col, aw = Math.max(1.3, aw0 - over / 0.4537 / col);
        why.style.setProperty("--aw", aw.toFixed(3));
      }
      stage.style.top = `${-Math.max(0, Math.round(stage.offsetHeight - window.innerHeight))}px`;
    };
    const over = () => Math.max(0, Math.round(stage.offsetHeight - window.innerHeight));
    // runs exactly while the stage is stuck: from it reaching its sticky place until it meets the end of
    // the section's content box
    const held = () => Math.max(1, why.clientHeight - parseFloat(getComputedStyle(why).paddingBottom) - stage.offsetHeight);
    ScrollTrigger.create({
      trigger: why,
      start: () => {
        fit();
        return `top+=${over()} top`;
      },
      end: () => `+=${Math.round(held())}`,
      scrub: 1, animation: tl,
    });
    return () => {
      why.classList.remove("why--switch");
      why.style.removeProperty("--aw");
      stage.style.top = "";
      undo();
    };
  });

  // a short landscape phone can't hold the block on screen: the points stay stacked, each lighting up as
  // it scrolls through, and the drawing's parts lift in turn as it passes
  mm.add("(max-width: 900px) and (max-height: 559px)", () => {
    whyTexts.forEach((t, i) => {
      const tl = gsap
        .timeline({ paused: true })
        .fromTo(charsOf[i], { color: DIM }, { color: LIT, stagger: 0.02, ease: "none" })
        .fromTo(whyBars[i], { scaleX: 0 }, { scaleX: 1, ease: "none", duration: charsOf[i].length * 0.02 }, 0);
      ScrollTrigger.create({ trigger: t, start: "top bottom", end: "bottom 85%", scrub: 0.8, animation: tl });
    });
    // the drawing sits below the points here: as it scrolls through, its three parts lift out in turn
    // (each settles as the next one rises; the last stays up)
    const c01 = (v: number) => Math.max(0, Math.min(1, v));
    ScrollTrigger.create({
      trigger: ".why__art", start: "top 85%", end: "bottom 40%", scrub: 0.8,
      onUpdate: (self) => {
        const s = self.progress * 3;
        [0, 1, 2].forEach((i) => {
          ram[i] = Math.min(c01((s - i) / 0.4), i < 2 ? 1 - c01((s - i - 1) / 0.4) : 1);
        });
        sendRam();
      },
    });
    Object.assign(ram, { 0: 0, 1: 0, 2: 0 });
    sendRam();
    return () => gsap.set(whyBars, { clearProps: "all" });
  });
}
