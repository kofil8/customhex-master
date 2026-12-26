import type { Metadata } from "next";
import { AboutDetails } from "@/components/AboutDetails";
import { AwardsSection } from "@/components/AwardsSection";
import { GallerySection } from "@/components/GallerySection";
import { TeamSection } from "@/components/TeamSection";
import { Testimonials02 } from "@/components/Testimonials02";

export const metadata: Metadata = {
  title: "About Us | CustomHex",
  description:
    "Meet the team behind CustomHex, a global digital brand and tech agency building bespoke strategies and innovative solutions.",
};

export default function AboutPage() {
  return (
    <>
      <AboutDetails />
      <TeamSection />
      <GallerySection />
      <AwardsSection />
      <Testimonials02 />
    </>
  );
}