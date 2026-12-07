import type { Metadata } from "next";
import { ContactPage } from "@/modules/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact — Ultra.sh",
  description: "Talk to a person, not a bot. Tell us who you are and what you’re running, or find the city nearest your users.",
};

export default function Page() {
  return <ContactPage />;
}
