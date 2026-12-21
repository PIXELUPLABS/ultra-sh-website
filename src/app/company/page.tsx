import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { CompanyPage } from "@/modules/company/company-page";

export const metadata: Metadata = {
  title: "Company — Ultra.sh",
  description: "Ultra has run its own servers since 2011: AMD EPYC hardware, NVMe storage and our own network in five cities, with people on support around the clock.",
};

/* On the home, pricing, contact and compare pages' scale: drawn at 90% on the 1660px scale, its text at Figma's own px. */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max-90" />
      <CompanyPage />
    </>
  );
}
