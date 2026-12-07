import type { Metadata } from "next";
import { CompanyPage } from "@/modules/company/company-page";

export const metadata: Metadata = {
  title: "Company — Ultra.sh",
  description: "Ultra has run its own servers since 2011: AMD EPYC hardware, NVMe storage and our own network in five cities, with people on support around the clock.",
};

export default function Page() {
  return <CompanyPage />;
}
