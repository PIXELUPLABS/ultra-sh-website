import type { Metadata } from "next";
import { PricingPage } from "@/modules/pricing/pricing-page";

export const metadata: Metadata = {
  title: "Pricing — Ultra.sh",
  description: "Plans start at $0 a month. Every plan runs the same sandboxes at the same per-second prices. Only the limits change.",
};

export default function Page() {
  return <PricingPage />;
}
