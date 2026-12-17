import React from "react";
import { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact Amanuel Getu | Design Inquiries & Bookings",
  description:
    "Get in touch with Amanuel Getu for brand identity, packaging, poster design, and creative direction. Available for freelance projects worldwide.",
};

export default function ContactPage() {
  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <SectionHeading
          badge="Direct Inquiries"
          title="Let's Build Something Memorable"
          subtitle="Currently scheduling new branding projects, packaging design, and visual identity contracts. Reach out via email, WhatsApp, or through the inquiry form below."
          align="center"
        />
      </div>
      <ContactSection />
    </div>
  );
}
