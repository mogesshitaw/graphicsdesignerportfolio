import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { AllSlidesShowcaseSection } from "@/components/sections/AllSlidesShowcaseSection";
import { AboutPreviewSection } from "@/components/sections/AboutPreviewSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SkillsToolsSection } from "@/components/sections/SkillsToolsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <AllSlidesShowcaseSection />
      <AboutPreviewSection />
      <ServicesSection />
      <SkillsToolsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
