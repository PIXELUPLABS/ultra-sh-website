import type { Metadata } from "next";
import { HomePage } from "@/modules/home/home-page";

export const metadata: Metadata = {
  title: "Ultra.sh — Give every agent the fastest computer",
  description:
    "The fastest, most affordable cloud computers your agents can spin up, pause, fork and throw away. Each one is an isolated microVM on servers we own, from $0.0151 an hour, billed per second.",
};

export default function Page() {
  return <HomePage />;
}
