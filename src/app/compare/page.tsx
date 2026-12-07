import type { Metadata } from "next";
import { ComparePage } from "@/modules/compare/compare-page";

export const metadata: Metadata = {
  title: "Compare — Ultra.sh",
  description: "How Ultra compares with other agent sandboxes on price, speed and what every sandbox includes.",
};

export default function Page() {
  return <ComparePage />;
}
