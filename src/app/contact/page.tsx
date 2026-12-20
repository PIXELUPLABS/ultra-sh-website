import type { Metadata } from "next";
import { ScaleMode } from "@/components/layout/scale-mode";
import { ContactPage } from "@/modules/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact — Ultra.sh",
  description: "Talk to a person, not a bot. Tell us who you are and what you’re running, or find the city nearest your users.",
};

/* On the home and pricing pages' scale: drawn at 90% on the 1660px scale, its text at Figma's own px. */
export default function Page() {
  return (
    <>
      <ScaleMode mode="max-90" />
      <ContactPage />
    </>
  );
}
