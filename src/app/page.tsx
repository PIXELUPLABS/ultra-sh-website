import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { HomePage } from "@/modules/home/home-page";

export const metadata: Metadata = {
  title: "Ultra.sh — Give every agent the fastest computer",
  description:
    "The fastest, most affordable cloud computers your agents can spin up, pause, fork and throw away. Each one is an isolated microVM on servers we own, from $0.0151 an hour, billed per second.",
};

/* The page stops growing past a 1660px window (the same scale as /home-7, with its footer the CTA's height), so the browser's
   zoom scales the whole page instead of only the parts sized in px. */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max" />
      <HomePage />
    </>
  );
}
