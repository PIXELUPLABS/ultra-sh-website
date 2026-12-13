import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { HomePage } from "@/modules/home/home-page";

/** The home page at most 1660px wide: past a 1660px window the content stops growing and sits in the middle,
    while the glyph fields, glows and backgrounds run on to the window's edges. */
export const metadata: Metadata = {
  title: "Ultra.sh — Home 7 (1660px max width)",
  description: "A trial of the home page on big screens: content at most 1660px wide, centred, the patterns full width.",
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <ScaleMode mode="max" />
      <HomePage />
    </>
  );
}
