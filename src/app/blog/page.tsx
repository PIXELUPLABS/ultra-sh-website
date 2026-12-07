import type { Metadata } from "next";
import { BlogPage } from "@/modules/blog/blog-page";

export const metadata: Metadata = {
  title: "Blog — Ultra.sh",
  description: "Product updates, engineering notes and benchmarks from the team building the fastest cloud computers for AI agents.",
};

export default function Page() {
  return <BlogPage />;
}
