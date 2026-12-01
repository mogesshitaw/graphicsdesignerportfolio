import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  Check,
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  Sparkles,
  Layers,
  Compass,
  FileCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { servicesData } from "@/data/services";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services & Design Capabilities",
  description:
    "Explore our full suite of graphic design services: Brand Identity, Logo Design, Packaging, Editorial Print, Social Media, Posters, and Merchandising.",
};

const processPhases = [
  {
    phase: "01",
    title: "Discovery & Briefing",
    description:
      "We dive deep into your market niche, target demographics, brand values, and competitors to formulate a concrete design brief and visual direction.",
    icon: Compass,
  },
  {
    phase: "02",
    title: "Concept Exploration",
    description:
      "We produce diverse sketches, typography combinations, layout variations, and moodboards, presenting 2-3 distinct creative concepts for your review.",
    icon: Sparkles,
  },
  {
    phase: "03",
    title: "Refinement & Polishing",
    description:
      "Based on your structured feedback, we refine the chosen route, balancing vector curves, color fidelity, spacing, and application contexts.",
    icon: Layers,
  },
  {
    phase: "04",
    title: "Final Delivery & Pre-Press",
    description:
      "We package all master vector files (AI, EPS, SVG, PDF), generate production-ready dielines/bleed specs, and deliver comprehensive style guides.",
    icon: FileCheck,
  },
];

const faqs = [
  {
    q: "What is your typical turnaround time for a project?",
    a: "Turnaround depends on scope: a standalone logo or poster takes 1-2 weeks, while full brand identity systems and multi-SKU packaging lines typically span 3-6 weeks.",
  },
  {
    q: "Do you supply production-ready files for commercial printing?",
    a: "Yes, 100%. All print projects include CMYK press-ready PDFs with 3mm/0.125in bleeds, crop marks, spot varnish/foil layers, and Pantone (PMS) ink callouts.",
  },
  {
    q: "Can I request revisions during the design process?",
    a: "All packages include 2 to 3 structured revision rounds during the concept and refinement phases to ensure the final output exceeds expectations.",
  },
  {
    q: "How do we handle intellectual property and copyright?",
    a: "Upon final payment, full commercial copyright and ownership of the final approved design assets are transferred to you.",
  },
  {
    q: "How do I get started?",
    a: "Simply send an inquiry through our Contact page or WhatsApp with your project details, and I will reply within 24 hours with a custom proposal.",
  },
];

export default function ServicesPage() {
  return (
    <div className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
      {/* Page Header */}
      <header className="max-w-3xl mx-auto text-center space-y-4">
        <SectionHeading
          badge="Capabilities &amp; Scope"
          title="Full-Spectrum Graphic Design Services"
          subtitle="Precision craftsmanship engineered to elevate brands across both tangible physical media and high-resolution digital environments."
          align="center"
        />
      </header>

      {/* 9 Services Deep Dive */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, idx) => (
          <div
            key={service.id}
            id={service.slug}
            className="p-8 rounded-3xl bg-white border border-neutral-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                  <DynamicIcon name={service.iconName} className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs text-neutral-400 font-bold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-primary mb-2">
                {service.title}
              </h2>
              <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-3">
                {service.subtitle}
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Deliverables */}
              <div className="space-y-2.5 pt-4 border-t border-neutral-100">
                <span className="text-xs uppercase tracking-wider font-bold text-neutral-800 block">
                  Deliverables Included:
                </span>
                {service.deliverables.map((del, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-neutral-600">
                    <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-100">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-neutral-100 hover:bg-accent hover:text-white text-primary text-xs font-bold transition-all duration-300"
              >
                <span>Inquire About This Service</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* 4-Step Process Section */}
      <section className="p-8 md:p-14 rounded-3xl bg-primary text-white space-y-12">
        <div className="max-w-2xl text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-2">
            Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            The Creative Process: From Brief to Master Delivery
          </h2>
          <p className="text-neutral-400 text-sm md:text-base mt-2">
            A disciplined, collaborative framework designed to eliminate guesswork and produce visually stunning results on schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {processPhases.map((phase) => {
            const Icon = phase.icon;
            return (
              <div
                key={phase.phase}
                className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-neutral-500">
                    PHASE {phase.phase}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-white">{phase.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {phase.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQs Section */}
      <section className="space-y-8 max-w-4xl mx-auto">
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Common Questions About Working Together"
          subtitle="Everything you need to know about timelines, deliverables, print proofs, and intellectual property."
          align="center"
        />

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-2 text-left"
            >
              <h3 className="font-bold text-base text-primary flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-accent shrink-0" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <div className="p-10 rounded-3xl bg-[#F5F5F0] border border-neutral-200 text-center space-y-4">
        <h3 className="text-2xl font-bold text-primary">
          Ready to kick off your design project?
        </h3>
        <p className="text-sm text-neutral-600 max-w-md mx-auto">
          Contact me with your ideas, requirements, or brand questions. I look forward to working with you!
        </p>
        <div className="pt-2">
          <Button href="/contact" variant="primary" size="lg" icon>
            Get In Touch Now
          </Button>
        </div>
      </div>
    </div>
  );
}
