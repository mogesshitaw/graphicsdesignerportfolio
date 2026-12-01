import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  Download,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Award,
  Sparkles,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: "About Amanu Getu | Senior Graphic Designer & Visual Strategist",
  description:
    "Learn about Amanu Getu, a Senior Graphic Designer with 5+ years of experience in brand identity, print design, editorial publication, and creative direction.",
};

export default function AboutPage() {
  return (
    <div className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
      {/* Hero / Intro Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-neutral-900 shadow-2xl border-4 border-white">
            <Image
              src="/AMANU-port-folio1/page-02.jpg"
              alt={profileData.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 450px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                {profileData.title}
              </span>
              <h2 className="text-2xl font-bold">{profileData.name}</h2>
              <p className="text-xs text-neutral-300">
                {profileData.location}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6 text-left">
          <SectionHeading
            badge="Biography"
            title="Translating Strategic Intent Into Enduring Visual Identities"
            subtitle={profileData.subtitle}
            className="mb-4"
          />

          <div className="space-y-4 text-neutral-700 text-base leading-relaxed">
            {profileData.extendedBio.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-neutral-200">
            <div>
              <div className="text-3xl font-extrabold text-primary">
                {profileData.stats.yearsExperience}+
              </div>
              <div className="text-xs text-neutral-500 font-medium">
                Years Experience
              </div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-primary">
                {profileData.stats.completedProjects}+
              </div>
              <div className="text-xs text-neutral-500 font-medium">
                Projects Completed
              </div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-primary">
                {profileData.stats.satisfiedClients}+
              </div>
              <div className="text-xs text-neutral-500 font-medium">
                Happy Clients
              </div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-primary">
                {profileData.stats.onTimeDelivery}%
              </div>
              <div className="text-xs text-neutral-500 font-medium">
                On-Time Rate
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="/cv/designer-cv.pdf"
              download="Amanu-Getu-Graphic-Designer-CV.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors shadow-md shadow-accent/20"
            >
              <Download className="w-4 h-4" />
              <span>Download Full CV (PDF)</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-neutral-800 transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="p-8 md:p-12 rounded-3xl bg-white border border-neutral-200 space-y-8">
        <div className="max-w-2xl">
          <SectionHeading
            badge="Guiding Ethos"
            title="Design Philosophy &amp; Core Principles"
            subtitle={profileData.philosophy.quote}
            className="mb-0"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {profileData.philosophy.principles.map((pr, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#F5F5F0]/80 border border-neutral-200/80 space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <h4 className="font-bold text-lg text-primary">{pr.title}</h4>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {pr.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Education Timelines */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Work Experience */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary">Work Experience</h3>
              <p className="text-xs text-neutral-500">Track record of impactful design leadership</p>
            </div>
          </div>

          <div className="space-y-6">
            {profileData.experiences.map((exp, idx) => (
              <div
                key={idx}
                className="p-6 md:p-8 rounded-2xl bg-white border border-neutral-200 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-lg font-bold text-primary">{exp.role}</h4>
                  <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-600 font-mono text-xs font-semibold">
                    {exp.period}
                  </span>
                </div>
                <div className="text-xs text-accent font-semibold uppercase tracking-wider">
                  {exp.company} &bull; {exp.location}
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {exp.description}
                </p>
                <div className="space-y-1.5 pt-2">
                  {exp.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-neutral-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Software Proficiency */}
        <div className="lg:col-span-5 space-y-12">
          {/* Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary">Education</h3>
                <p className="text-xs text-neutral-500">Academic &amp; certification pedigree</p>
              </div>
            </div>

            <div className="space-y-4">
              {profileData.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-2"
                >
                  <span className="text-xs font-mono font-semibold text-accent block">
                    {edu.period}
                  </span>
                  <h4 className="text-base font-bold text-primary">{edu.degree}</h4>
                  <div className="text-xs text-neutral-500">{edu.institution}</div>
                  <p className="text-xs text-neutral-600 leading-relaxed pt-1">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Software Skills */}
          <div className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-4">
            <h4 className="font-bold text-base text-primary">Software Proficiency</h4>
            <div className="space-y-4">
              {profileData.tools.map((tool) => (
                <div key={tool.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-neutral-800 font-semibold">{tool.name}</span>
                    <span className="text-accent font-mono">{tool.proficiency}%</span>
                  </div>
                  <div className="w-full bg-neutral-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-accent h-full rounded-full"
                      style={{ width: `${tool.proficiency}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
