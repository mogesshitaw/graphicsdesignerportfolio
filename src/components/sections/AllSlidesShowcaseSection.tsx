"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ZoomIn, Sparkles, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { allPortfolioSlides } from "@/data/slides";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LightboxModal } from "@/components/ui/LightboxModal";

export function AllSlidesShowcaseSection() {
  const [filterFolder, setFilterFolder] = useState<"All" | "AG-final-portfolio-1" | "AMANU-port-folio1" | "tshirt-designs">("All");
  const [activeSlideIndex, setActiveSlideIndex] = useState<number | null>(null);

  const displayedSlides = allPortfolioSlides.filter((s) => {
    if (filterFolder === "All") return true;
    return s.folder === filterFolder;
  });

  const activeSlide =
    activeSlideIndex !== null && displayedSlides[activeSlideIndex]
      ? displayedSlides[activeSlideIndex]
      : null;

  return (
    <section className="py-20 md:py-28 bg-white border-b border-neutral-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <SectionHeading
            badge={`Complete ${allPortfolioSlides.length}-Slide Archive`}
            title="Every Masterpiece In One Place"
            subtitle="Browse all original design slides across Custom T-Shirts, AG Final Portfolio, and AMANU Portfolio. Click any slide to view in high resolution."
            className="mb-0"
          />

          {/* Collection Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 bg-neutral-100 p-1 rounded-full text-xs font-semibold shrink-0">
            {[
              { id: "All", label: `All ${allPortfolioSlides.length} Slides` },
              { id: "tshirt-designs", label: "T-Shirts (4)" },
              { id: "AG-final-portfolio-1", label: "AG (18)" },
              { id: "AMANU-port-folio1", label: "AMANU (19)" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setFilterFolder(f.id as typeof filterFolder);
                  setActiveSlideIndex(null);
                }}
                className={`px-4 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                  filterFolder === f.id
                    ? "bg-primary text-white shadow-xs"
                    : "text-neutral-600 hover:text-primary"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Slides Grid (Showing first 12 with button to see all 37) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayedSlides.slice(0, 12).map((slide, idx) => (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (idx % 8) * 0.04 }}
              onClick={() => setActiveSlideIndex(idx)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-200 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover object-center group-hover:scale-106 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 sm:p-4 text-white">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-black/60 font-mono">
                    #{String(slide.slideNumber).padStart(2, "0")}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-accent font-semibold uppercase">
                    {slide.category}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm line-clamp-1">
                    {slide.title}
                  </h4>
                  <span className="text-[10px] text-accent flex items-center gap-1 mt-0.5">
                    <ZoomIn className="w-3 h-3" />
                    <span>Expand</span>
                  </span>
                </div>
              </div>

              {/* Static Slide Number Pill */}
              <div className="absolute bottom-2 left-2 group-hover:opacity-0 transition-opacity">
                <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white text-[10px] font-mono">
                  #{String(slide.slideNumber).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All 37 Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-[#FAFAF7] border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-primary">
              Showing 12 of {allPortfolioSlides.length} Original Portfolio Slides
            </h4>
            <p className="text-xs text-neutral-500">
              Browse, filter by category, and inspect every slide in the dedicated gallery.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors shadow-md shadow-accent/20 shrink-0"
          >
            <span>Explore All {allPortfolioSlides.length} Slides &amp; Filters</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={Boolean(activeSlide)}
        imageUrl={activeSlide ? activeSlide.image : null}
        altText={activeSlide ? activeSlide.title : "Portfolio slide"}
        title={activeSlide ? `${activeSlide.title} (Slide #${activeSlide.slideNumber})` : undefined}
        category={activeSlide ? activeSlide.category : undefined}
        sourceLabel={activeSlide ? activeSlide.folderLabel : undefined}
        onClose={() => setActiveSlideIndex(null)}
        onPrev={() => {
          if (activeSlideIndex !== null && activeSlideIndex > 0) {
            setActiveSlideIndex(activeSlideIndex - 1);
          }
        }}
        onNext={() => {
          if (activeSlideIndex !== null && activeSlideIndex < displayedSlides.length - 1) {
            setActiveSlideIndex(activeSlideIndex + 1);
          }
        }}
        hasPrev={activeSlideIndex !== null && activeSlideIndex > 0}
        hasNext={activeSlideIndex !== null && activeSlideIndex < displayedSlides.length - 1}
      />
    </section>
  );
}
