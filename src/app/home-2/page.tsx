import type { Metadata } from "next";
import { HomePage } from "@/modules/home-classic/home-page";

/** The first home page (the original HTML / CSS site), kept as it was before the redesign. */
export const metadata: Metadata = {
  title: "Ultra.sh — Home 2",
  description: "Dedicated AMD EPYC hosts, managed for you, with real people on duty 24/7.",
};

export default function Page() {
  return <HomePage />;
}
