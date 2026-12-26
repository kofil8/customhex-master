import type { Metadata } from "next";
import { FaqPage } from "@/components/FaqPage";

export const metadata: Metadata = {
  title: "FAQ | CustomHex",
  description:
    "Answers to common questions about services, pricing, timelines, branding, SEO, and social media management.",
};

export default function FaqRoute() {
  return <FaqPage />;
}