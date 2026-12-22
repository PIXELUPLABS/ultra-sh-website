import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { HomePage } from "@/modules/home-v2/home-page";

export const metadata: Metadata = {
  title: "Ultra.sh — Give every agent the fastest computer",
  description:
    "Ultra.sh runs isolated Firecracker microVM sandboxes for AI agents and runners for GitHub Actions, on servers and a network we own. Works with the E2B SDK. From $0.0151 an hour, billed per second.",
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
