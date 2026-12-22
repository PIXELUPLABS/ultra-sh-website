import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { META } from "@/modules/ultra-cc/data";
import { UltraCcPage } from "@/modules/ultra-cc/ultra-cc-page";

export const metadata: Metadata = { title: META.title, description: META.description };

/* The Ultra.cc page on the pricing page's scale: drawn at 90% on the 1660px scale, its text at Figma's own px. */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max-90" />
      <UltraCcPage />
    </>
  );
}
