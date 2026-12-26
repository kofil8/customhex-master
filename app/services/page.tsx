import type { Metadata } from "next";
import { ServicesPage } from "@/components/ServicesPage";

export const metadata: Metadata = {
  title: "Services | CustomHex",
  description:
    "Explore CustomHex services: web development, digital marketing, e-commerce, branding, and consulting.",
};

export default function ServicesRoute() {
  return <ServicesPage />;
}