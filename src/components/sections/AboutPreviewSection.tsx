"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, ArrowUpRight, CheckCircle2, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { profileData } from "@/data/profile";

export function AboutPreviewSection() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-neutral-100 shadow-xl border border-neutral-200">
              <Image
                src="/AMANU-port-folio1/page-02.jpg"
                alt={profileData.name}
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-xl font-bold">{profileData.name}</div>
                <div className="text-xs text-neutral-300 font-medium">
                  {profileData.title} &bull; Addis Ababa
                </div>
              </div>
            </div>

            {/* Design Philosophy Card */}
            <div className="mt-6 p-6 rounded-2xl bg-[#F5F5F0] border border-neutral-200/80 relative">
              <Quote className="w-8 h-8 text-accent/20 absolute top-4 right-4" />
              <div className="text-xs font-bold uppercase tracking-wider text-accent mb-2">
                Design Philosophy
              </div>
              <p className="text-sm italic text-neutral-700 leading-relaxed">
                &ldquo;{profileData.philosophy.quote}&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Text & Experience Stats Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <SectionHeading
              badge="About The Designer"
              title="Crafting Visual Identity With Purpose & Passion"
              subtitle={profileData.bio}
              className="mb-6"
            />

            <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
              {profileData.extendedBio.slice(0, 2).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Core Competencies Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 pb-4">
              {[
                "Strategic Brand Identity Systems",
                "High-End Packaging & Dielines",
                "Editorial Publication & Print Layout",
                "Typographic Posters & Key Visuals",
                "Outdoor Billboards & Large Signage",
                "Merchandise & Screenprint Graphics",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-neutral-800">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Button href="/about" variant="primary" size="md" icon>
                Read Full Story
              </Button>
              <a
                href="/cv/designer-cv.pdf"
                download="Amanuel-Getu-Graphic-Designer-CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-neutral-300 hover:border-primary hover:bg-primary hover:text-white text-sm font-semibold text-primary transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
