import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { ComparePage } from "@/modules/compare/compare-page";

export const metadata: Metadata = {
  title: "Compare — Ultra.sh",
  description: "How Ultra compares with other agent sandboxes on price, speed and what every sandbox includes.",
};

/* On the home, pricing and contact pages' scale: drawn at 90% on the 1660px scale, its text at Figma's own px. */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max-90" />
      <ComparePage />
    </>
  );
}
