import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { HomePage } from "@/modules/home/home-page";

/** The home page with a gentler scale above 1440 (option 3): it grows about a third as fast as the window, up to 15px a rem, centred past that. */
export const metadata: Metadata = {
  title: "Ultra.sh — Home 5 (slower scaling)",
  description: "A trial of the home page on big screens: slower scaling.",
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <ScaleMode mode="ease" />
      <HomePage />
    </>
  );
}
