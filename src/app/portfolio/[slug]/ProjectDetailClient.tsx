"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Calendar,
  User,
  Clock,
  Layers,
  ZoomIn,
  Quote,
} from "lucide-react";
import { motion } from "framer-motion";
import { Project } from "@/types";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { Button } from "@/components/ui/Button";

interface ProjectDetailClientProps {
  project: Project;
  prevProject: Project | null;
  nextProject: Project | null;
}

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <article className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Breadcrumb & Back Link */}
      <div className="flex items-center justify-between pb-8 border-b border-neutral-200">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio Gallery</span>
        </Link>

        <span className="px-3 py-1 rounded-full bg-accent/10 text-accent font-semibold text-xs border border-accent/20">
          {project.category}
        </span>
      </div>

      {/* Project Header */}
      <header className="py-12 md:py-16 space-y-6 max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-neutral-500">
          <span>{project.subcategory || project.category}</span>
          <span>&bull;</span>
          <span>{project.year}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight leading-[1.12]">
          {project.title}
        </h1>

        <p className="text-lg md:text-xl text-neutral-600 leading-relaxed">
          {project.description}
        </p>

        {/* Project Meta Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-neutral-200">
          <div>
            <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-1 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span>Client</span>
            </div>
            <div className="text-sm font-bold text-primary">
              {project.client || "Confidential Atelier"}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-1 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Role</span>
            </div>
            <div className="text-sm font-bold text-primary">
              {project.role || "Lead Designer"}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>Timeline</span>
            </div>
            <div className="text-sm font-bold text-primary">
              {project.duration || "4 Weeks"}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Release</span>
            </div>
            <div className="text-sm font-bold text-primary">{project.year}</div>
          </div>
        </div>
      </header>

      {/* Main Cover Image */}
      <div
        className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-neutral-900 shadow-2xl border border-neutral-200 cursor-pointer group"
        onClick={() => setSelectedImage(project.coverImage)}
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1200px"
          className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-md text-primary font-bold text-xs flex items-center gap-2 shadow-lg">
            <ZoomIn className="w-4 h-4 text-accent" />
            <span>Click to expand high-res view</span>
          </span>
        </div>
      </div>

      {/* Content Columns: Overview & Software */}
      <section className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Overview & Objectives */}
        <div className="lg:col-span-8 space-y-12">
          {/* Overview */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-accent">
              Project Overview
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-primary">
              Context, Challenge &amp; Strategic Vision
            </h3>
            <p className="text-neutral-700 text-base md:text-lg leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* Objectives */}
          <div className="space-y-6 p-8 rounded-3xl bg-white border border-neutral-200">
            <h3 className="text-xl font-bold text-primary">
              Design Objectives &amp; Requirements
            </h3>
            <div className="space-y-3">
              {project.objectives.map((obj, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm sm:text-base text-neutral-700 leading-normal">
                    {obj}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Creative Process */}
          <div className="space-y-8">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-accent">
                Creative Process
              </h2>
              <h3 className="text-2xl sm:text-3xl font-bold text-primary mt-1">
                How The Solution Was Engineered
              </h3>
            </div>

            <div className="space-y-6">
              {project.process.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-6 md:p-8 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-300 transition-colors space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-neutral-100 text-accent">
                      Step {step.stepNumber}
                    </span>
                    <h4 className="text-lg font-bold text-primary">{step.title}</h4>
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed pl-1">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Toolkit, Deliverables & Impact */}
        <div className="lg:col-span-4 space-y-8">
          {/* Software Used */}
          <div className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Software &amp; Tools Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1.5 rounded-lg bg-neutral-100 text-neutral-800 text-xs font-medium"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Key Deliverables */}
          {project.deliverables && (
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Key Deliverables
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700">
                {project.deliverables.map((del, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-accent font-bold">&bull;</span>
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Measurable Results */}
          {project.results && (
            <div className="p-6 rounded-2xl bg-[#111111] text-white space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-accent">
                Project Impact
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm text-neutral-300">
                {project.results.map((res, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Client Testimonial */}
          {project.testimonial && (
            <div className="p-6 rounded-2xl bg-accent/5 border border-accent/20 space-y-3 relative">
              <Quote className="w-6 h-6 text-accent/30 absolute top-4 right-4" />
              <div className="text-xs font-bold uppercase tracking-wider text-accent">
                Client Verdict
              </div>
              <p className="text-xs sm:text-sm italic text-neutral-800 leading-relaxed">
                &ldquo;{project.testimonial.quote}&rdquo;
              </p>
              <div className="pt-2 text-xs">
                <div className="font-bold text-primary">
                  {project.testimonial.author}
                </div>
                <div className="text-neutral-500">
                  {project.testimonial.role}, {project.testimonial.company}
                </div>
              </div>
            </div>
          )}

          {/* Start Project CTA */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-primary to-neutral-900 text-white space-y-3 text-center">
            <h4 className="font-bold text-base">Inspired by this project?</h4>
            <p className="text-xs text-neutral-400">
              Let's create something extraordinary for your brand.
            </p>
            <Button href="/contact" variant="primary" size="sm" className="w-full">
              Start Your Project
            </Button>
          </div>
        </div>
      </section>

      {/* Design Gallery Showcase */}
      {project.gallery.length > 0 && (
        <section className="py-12 border-t border-neutral-200">
          <div className="mb-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-accent">
              Visual Showcase
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-primary mt-1">
              Final Design Gallery
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              Click any image to view in fullscreen high-definition.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.gallery.map((imgUrl, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(imgUrl)}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <Image
                  src={imgUrl}
                  alt={`${project.title} slide ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-4 py-2 rounded-full bg-white text-primary text-xs font-bold flex items-center gap-1.5 shadow-md">
                    <ZoomIn className="w-3.5 h-3.5 text-accent" />
                    <span>View Slide {idx + 1}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Project Navigation */}
      <nav className="mt-16 pt-12 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {prevProject && (
          <Link
            href={`/portfolio/${prevProject.slug}`}
            className="p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-300 hover:shadow-md transition-all duration-300 flex items-center gap-4 group"
          >
            <div className="p-3 rounded-full bg-neutral-100 group-hover:bg-accent group-hover:text-white transition-colors shrink-0">
              <ArrowLeft className="w-5 h-5" />
            </div>
            <div className="text-left overflow-hidden">
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                Previous Case
              </div>
              <div className="font-bold text-base text-primary truncate group-hover:text-accent transition-colors">
                {prevProject.title}
              </div>
            </div>
          </Link>
        )}

        {nextProject && (
          <Link
            href={`/portfolio/${nextProject.slug}`}
            className="p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-300 hover:shadow-md transition-all duration-300 flex items-center justify-between sm:justify-end gap-4 group sm:text-right"
          >
            <div className="overflow-hidden">
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                Next Case
              </div>
              <div className="font-bold text-base text-primary truncate group-hover:text-accent transition-colors">
                {nextProject.title}
              </div>
            </div>
            <div className="p-3 rounded-full bg-neutral-100 group-hover:bg-accent group-hover:text-white transition-colors shrink-0">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>
        )}
      </nav>

      {/* Lightbox Component */}
      <LightboxModal
        isOpen={Boolean(selectedImage)}
        imageUrl={selectedImage}
        onClose={() => setSelectedImage(null)}
        title={project.title}
      />
    </article>
  );
}
