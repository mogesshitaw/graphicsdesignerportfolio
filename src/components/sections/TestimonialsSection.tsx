"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profileData } from "@/data/profile";

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#F5F5F0]/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Client Endorsements"
          title="Trusted By Ambitious Brands"
          subtitle="Real feedback from founders, marketing directors, and creative producers who trusted Aman Graphics to define their visual standard."
          align="center"
        />

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {profileData.testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 md:p-10 rounded-3xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative"
            >
              <div>
                {/* Rating stars & Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-neutral-200" />
                </div>

                <p className="text-neutral-700 text-base md:text-lg leading-relaxed italic mb-8">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author & Project info */}
              <div className="pt-6 border-t border-neutral-100 flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-base text-primary">{item.clientName}</h4>
                  <p className="text-xs text-neutral-500">
                    {item.clientRole}, <span className="font-medium text-neutral-700">{item.clientCompany}</span>
                  </p>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="text-[11px] font-semibold text-accent uppercase tracking-wider block">
                    Scope
                  </span>
                  <span className="text-xs text-neutral-600 font-medium">
                    {item.projectTitle}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
