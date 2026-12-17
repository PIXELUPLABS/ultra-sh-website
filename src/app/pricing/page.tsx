import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { PricingPage } from "@/modules/pricing-v2/pricing-page";

export const metadata: Metadata = {
  title: "Pricing — Ultra.sh",
  description: "Plans start at $0 a month. Every plan runs the same sandboxes at the same per-second prices. Only the limits change.",
};

/* The pricing page (Figma "Pricing", 3279:4290) on the home page's scale: drawn at 90% on the 1660px scale, its
   text at Figma's own px. The earlier pricing page stays in modules/pricing. */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max-90" />
      <PricingPage />
    </>
  );
}
