import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { HomePage } from "@/modules/home/home-page";

/** The home page at the site's own scale with tighter vertical spacing on windows 1600px and wider (option 4). */
export const metadata: Metadata = {
  title: "Ultra.sh — Home 6 (tighter spacing)",
  description: "A trial of the home page on big screens: tighter spacing.",
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <ScaleMode mode="tight" />
      <HomePage />
    </>
  );
}
