import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogSection } from "@/components/sections/BlogSection";

export const metadata: Metadata = {
  title: "CustomHex - Custom Software Agency Template",
  description:
    "Elevate your digital agency with CustomHex, a bold Webflow template that blends sleek design, smooth interactions, and effortless customization.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <ServicesSection />
      <Process />
      <Testimonials />
      <BlogSection />
    </>
  );
}