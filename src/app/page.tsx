import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { HomePage } from "@/modules/home/home-page";

export const metadata: Metadata = {
  title: "Ultra.sh — Give every agent the fastest computer",
  description:
    "The fastest, most affordable cloud computers your agents can spin up, pause, fork and throw away. Each one is an isolated microVM on servers we own, from $0.0151 an hour, billed per second.",
};

/* The page drawn as /home-7 looks at 80% browser zoom (it stops growing past a 1328px window, so the browser's
   zoom scales the whole page), with its text at /home-7's size at 100%. */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max-80" />
      <HomePage pricing={false} why={false} />
    </>
  );
}
