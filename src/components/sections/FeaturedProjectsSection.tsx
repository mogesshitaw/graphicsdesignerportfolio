"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjectsSection() {
  const featuredProjects = getFeaturedProjects().slice(0, 6);

  return (
    <section className="py-20 md:py-28 bg-[#F5F5F0]/70 border-y border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            badge="Selected Works"
            title="Featured Projects"
            subtitle="Explore a curated selection of brand identities, packaging, editorial prints, and promotional poster designs."
            className="mb-0"
          />
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors pb-2"
          >
            <span>Explore All 12+ Projects</span>
            <ArrowUpRight className="w-4 h-4 text-accent" />
          </Link>
        </div>

        {/* Projects Grid: 6 projects in responsive 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={idx < 3}
            />
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white text-sm font-semibold hover:bg-accent transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-accent/20"
          >
            <span>View Full Portfolio Gallery</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
