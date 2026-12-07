import { gsap } from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

/** Register the GSAP plugins the site uses (once, in the browser). */
export function registerGsap(): void {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, SplitText);
  registered = true;
}

export { gsap, ScrollTrigger, SplitText };
