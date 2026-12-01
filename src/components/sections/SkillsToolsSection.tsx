"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { profileData } from "@/data/profile";

export function SkillsToolsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#F8F8F4] border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Technical Mastery"
          title="Industry-Standard Software &amp; Toolkit"
          subtitle="Precision execution using specialized industry tools for vector crafting, high-end photo retouching, print pre-press, and motion identity."
          align="center"
        />

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {profileData.tools.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                    <DynamicIcon name={tool.iconName} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-primary">{tool.name}</h3>
                    <span className="text-xs text-neutral-500">{tool.category}</span>
                  </div>
                </div>
                <span className="text-sm font-bold font-mono text-accent">
                  {tool.proficiency}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-neutral-100 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tool.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + idx * 0.05, ease: "easeOut" }}
                  className="bg-accent h-full rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Design Disciplines Badges */}
        <div className="mt-16 text-center">
          <span className="text-xs uppercase tracking-widest text-neutral-500 font-bold block mb-4">
            Design Disciplines &amp; Standards
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            {[
              "CMYK Pre-Press Calibration",
              "Pantone Color Matching (PMS)",
              "Golden Ratio Grid Systems",
              "Vector Geometry & Bezier Control",
              "Large-Format Resolution Standards",
              "Dieline Structural Engineering",
              "Offset & Screen-Print Separation",
              "Visual Identity Guidelines",
              "Responsive SVG Systems",
            ].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-white border border-neutral-200 text-xs font-semibold text-neutral-700 shadow-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
