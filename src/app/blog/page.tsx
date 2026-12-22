import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { BlogPage } from "@/modules/blog/blog-page";

export const metadata: Metadata = {
  title: "Blog — Ultra.sh",
  description: "Product updates, engineering notes and benchmarks from the team building the fastest cloud computers for AI agents.",
};

/* On the home, pricing, compare and contact pages' scale, so its sections are the same size on a big screen. */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max-90" />
      <BlogPage />
    </>
  );
}
