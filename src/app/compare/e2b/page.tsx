import type { Metadata } from "next";
import { CompareE2bPage } from "@/modules/compare-e2b/compare-e2b-page";

export const metadata: Metadata = {
  title: "Ultra vs E2B — Ultra.sh",
  description: "Ultra and E2B side by side: price, pausing, forks, performance and what you pay across four workloads.",
};

export default function Page() {
  return <CompareE2bPage />;
}
