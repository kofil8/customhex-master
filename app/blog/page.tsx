import type { Metadata } from "next";
import { BlogPage } from "@/components/BlogPage";

export const metadata: Metadata = {
  title: "Blog | CustomHex",
  description:
    "Read insights on design, digital product strategy, marketing, and technology from the CustomHex team.",
};

export default function BlogRoute() {
  return <BlogPage />;
}