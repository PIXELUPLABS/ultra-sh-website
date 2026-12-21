import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { UltraCcPage } from "@/modules/ultra-cc/ultra-cc-page";

export const metadata: Metadata = {
  title: "Ultra.cc — Premium apps hosting that just works",
  description: "Expertly-tuned shared apps hosting starting at just €6.50EUR per month",
};

/* The Ultra.cc page (copy from ultra.cc) on the pricing page's scale: drawn at 90% on the 1660px scale, its text at
   Figma's own px. */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max-90" />
      <UltraCcPage />
    </>
  );
}
