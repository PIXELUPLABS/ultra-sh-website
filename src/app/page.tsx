import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { HomePage } from "@/modules/home-v2/home-page";

export const metadata: Metadata = {
  title: "Ultra.sh — Give every agent the fastest computer",
  description:
    "The fastest, most affordable cloud computers your agents can spin up, pause, fork and throw away. Each one is an isolated microVM on servers we own, from $0.0151 an hour, billed per second.",
};

/* The home page (Figma "LP V2"), drawn as it looks at 90% browser zoom on the 1660px scale (it stops growing
   past a 1494px window, so the browser's zoom scales the whole page), with its text at Figma's own px. The
   /home-5…/home-7 trials keep the first home page (modules/home). */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max-90" />
      <HomePage />
    </>
  );
}
