"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { servicesData } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="py-20 md:py-28 bg-[#111111] text-white relative overflow-hidden">
      {/* Decorative gradient accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-neutral-800/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Specialized Services"
          title="Creative Design Solutions Tailored For Growth"
          subtitle="From concept to final print, every deliverable is meticulously crafted with high aesthetic fidelity and strategic market positioning."
          align="center"
          dark
        />

        {/* 9 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group p-8 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-accent/50 hover:bg-neutral-850 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header Icon + Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-neutral-800 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    <DynamicIcon name={service.iconName} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono text-neutral-600 group-hover:text-neutral-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-200 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Key Deliverables bullet list */}
                <div className="space-y-2 mb-6 pt-4 border-t border-neutral-800/80">
                  <span className="text-xs uppercase tracking-wider text-neutral-500 font-semibold block mb-2">
                    Key Deliverables:
                  </span>
                  {service.deliverables.slice(0, 3).map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-neutral-300">
                      <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Link */}
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 group-hover:text-accent transition-colors pt-2"
              >
                <span>View Details &amp; Process</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-neutral-900/90 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="text-xl font-bold text-white">Need a bespoke design package?</h4>
            <p className="text-sm text-neutral-400 mt-1">
              Have a custom project or combined branding scope? Let's discuss your timeline and budget.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3.5 rounded-full bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors shrink-0 shadow-md shadow-accent/20"
          >
            Get a Custom Proposal
          </Link>
        </div>
      </div>
    </section>
  );
}
