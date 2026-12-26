import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Contact | CustomHex",
  description:
    "Contact CustomHex across New York, Australia, and London. Share your project and start the journey.",
};

export default function ContactRoute() {
  return <ContactPage />;
}