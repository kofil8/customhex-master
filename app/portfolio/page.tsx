import type { Metadata } from "next";
import { PortfolioPage } from "@/components/PortfolioPage";

export const metadata: Metadata = {
  title: "Portfolio | CustomHex",
  description:
    "Explore CustomHex featured projects across web design, branding, digital marketing, and e-commerce.",
};

export default function PortfolioRoute() {
  return <PortfolioPage />;
}