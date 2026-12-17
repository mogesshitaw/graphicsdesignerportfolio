"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, ZoomIn, Layers, Grid, ArrowUpRight } from "lucide-react";
import { projectsData, projectCategories } from "@/data/projects";
import { allPortfolioSlides } from "@/data/slides";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { PortfolioSlide } from "@/types";

export function PortfolioClient() {
  const [viewMode, setViewMode] = useState<"slides" | "cases">("slides");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedFolder, setSelectedFolder] = useState<"All" | "AG-final-portfolio-1" | "AMANU-port-folio1" | "tshirt-designs">("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Lightbox state for slides
  const [activeSlideIndex, setActiveSlideIndex] = useState<number | null>(null);

  // Filtered Slides
  const filteredSlides = useMemo(() => {
    return allPortfolioSlides.filter((slide) => {
      const matchesCategory =
        selectedCategory === "All" || slide.category === selectedCategory;
      const matchesFolder =
        selectedFolder === "All" || slide.folder === selectedFolder;
      const matchesSearch =
        searchQuery.trim() === "" ||
        slide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        slide.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        slide.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        slide.folderLabel.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesFolder && matchesSearch;
    });
  }, [selectedCategory, selectedFolder, searchQuery]);

  // Filtered Projects (Case Studies)
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tools.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const activeSlide: PortfolioSlide | null =
    activeSlideIndex !== null && filteredSlides[activeSlideIndex]
      ? filteredSlides[activeSlideIndex]
      : null;

  const handlePrevSlide = () => {
    if (activeSlideIndex !== null && activeSlideIndex > 0) {
      setActiveSlideIndex(activeSlideIndex - 1);
    }
  };

  const handleNextSlide = () => {
    if (activeSlideIndex !== null && activeSlideIndex < filteredSlides.length - 1) {
      setActiveSlideIndex(activeSlideIndex + 1);
    }
  };

  return (
    <div className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <SectionHeading
        badge="Complete Portfolio Gallery"
        title="Visual Identity, Packaging &amp; Print Archive"
        subtitle="Browse all 41 original high-resolution design slides across AG Final Portfolio, AMANU Portfolio &amp; Custom T-Shirt Designs, or explore in-depth client case studies."
        align="center"
      />

      {/* Main Mode Toggle: Slides Gallery vs Case Studies */}
      <div className="flex items-center justify-center mb-10">
        <div className="inline-flex items-center p-1.5 rounded-full bg-neutral-200/80 border border-neutral-300 shadow-inner">
          <button
            onClick={() => setViewMode("slides")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
              viewMode === "slides"
                ? "bg-accent text-white shadow-md shadow-accent/20"
                : "text-neutral-600 hover:text-primary"
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>All {allPortfolioSlides.length} Portfolio Slides</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
              viewMode === "slides" ? "bg-white/20 text-white" : "bg-neutral-300 text-neutral-700"
            }`}>
              {allPortfolioSlides.length}
            </span>
          </button>

          <button
            onClick={() => setViewMode("cases")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
              viewMode === "cases"
                ? "bg-primary text-white shadow-md shadow-primary/20"
                : "text-neutral-600 hover:text-primary"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Client Case Studies</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
              viewMode === "cases" ? "bg-white/20 text-white" : "bg-neutral-300 text-neutral-700"
            }`}>
              {projectsData.length}
            </span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="mb-10 space-y-6">
        {/* Search Bar */}
        <div className="max-w-md mx-auto relative">
          <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              viewMode === "slides"
                ? `Search across all ${allPortfolioSlides.length} slides by title, category, or folder...`
                : "Search case studies by keyword, client, or software..."
            }
            className="w-full pl-12 pr-4 py-3 rounded-full bg-white border border-neutral-300 text-sm focus:outline-none focus:border-accent shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-primary"
            >
              Clear
            </button>
          )}
        </div>

        {/* Source Folder Selector (Visible in slides view) */}
        {viewMode === "slides" && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 mr-1">
              Collection:
            </span>
            {[
              { id: "All", label: "All Collections", count: allPortfolioSlides.length },
              { id: "tshirt-designs", label: "T-Shirt & Jersey Designs", count: 4 },
              { id: "AG-final-portfolio-1", label: "AG Final Portfolio", count: 18 },
              { id: "AMANU-port-folio1", label: "AMANU Portfolio", count: 19 },
            ].map((f) => {
              const isSelected = selectedFolder === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setSelectedFolder(f.id as typeof selectedFolder)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-neutral-900 text-white shadow-xs"
                      : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300"
                  }`}
                >
                  {f.label} ({f.count})
                </button>
              );
            })}
          </div>
        )}

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {projectCategories.map((cat) => {
            const count =
              viewMode === "slides"
                ? cat === "All"
                  ? allPortfolioSlides.filter((s) => selectedFolder === "All" || s.folder === selectedFolder).length
                  : allPortfolioSlides.filter(
                      (s) => (selectedFolder === "All" || s.folder === selectedFolder) && s.category === cat
                    ).length
                : cat === "All"
                ? projectsData.length
                : projectsData.filter((p) => p.category === cat).length;

            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                    isSelected ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 flex items-center justify-between text-xs text-neutral-500 font-medium px-2">
        <span>
          Showing{" "}
          <strong className="text-primary font-bold">
            {viewMode === "slides" ? filteredSlides.length : filteredProjects.length}
          </strong>{" "}
          {viewMode === "slides" ? "slides" : "case studies"}
        </span>
        {selectedCategory !== "All" && (
          <span className="text-accent font-semibold">
            Category: {selectedCategory}
          </span>
        )}
      </div>

      {/* VIEW MODE 1: ALL 37 PORTFOLIO SLIDES */}
      {viewMode === "slides" && (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence>
            {filteredSlides.map((slide, idx) => (
              <motion.div
                key={slide.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: (idx % 12) * 0.03 }}
                className="group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-neutral-200 shadow-xs hover:shadow-xl hover:border-neutral-300 transition-all duration-500"
              >
                {/* Image Container with Zoom Trigger */}
                <div
                  onClick={() => setActiveSlideIndex(idx)}
                  className="block relative aspect-[4/3] w-full overflow-hidden bg-neutral-900 cursor-pointer"
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-primary text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <ZoomIn className="w-3.5 h-3.5 text-accent" />
                      <span>Click to view full slide</span>
                    </span>
                  </div>

                  {/* Folder Tag Badge */}
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-white font-mono text-[11px] font-semibold">
                      #{String(slide.slideNumber).padStart(2, "0")}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-md text-neutral-800 font-medium text-[11px] shadow-xs">
                      {slide.folderLabel}
                    </span>
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="px-2.5 py-1 rounded-full bg-accent/90 backdrop-blur-md text-white font-semibold text-[10px] uppercase tracking-wider">
                      {slide.category}
                    </span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-bold text-base text-primary group-hover:text-accent transition-colors duration-200 leading-snug">
                      {slide.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                      {slide.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                    <button
                      onClick={() => setActiveSlideIndex(idx)}
                      className="inline-flex items-center gap-1 text-accent font-semibold hover:underline cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Full Preview</span>
                    </button>

                    {slide.relatedSlug && (
                      <Link
                        href={`/portfolio/${slide.relatedSlug}`}
                        className="inline-flex items-center gap-1 text-neutral-500 hover:text-primary font-medium"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* VIEW MODE 2: CLIENT CASE STUDIES */}
      {viewMode === "cases" && (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Empty State */}
      {((viewMode === "slides" && filteredSlides.length === 0) ||
        (viewMode === "cases" && filteredProjects.length === 0)) && (
        <div className="text-center py-20 bg-white rounded-3xl border border-neutral-200 p-8">
          <Sparkles className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-primary">No matching items found</h3>
          <p className="text-sm text-neutral-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search query or reset the filters to browse all works.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedFolder("All");
              setSearchQuery("");
            }}
            className="mt-6 px-6 py-2.5 rounded-full bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Interactive Lightbox Modal with Next/Previous Controls */}
      <LightboxModal
        isOpen={Boolean(activeSlide)}
        imageUrl={activeSlide ? activeSlide.image : null}
        altText={activeSlide ? activeSlide.title : "Portfolio slide"}
        title={activeSlide ? `${activeSlide.title} (Slide #${activeSlide.slideNumber})` : undefined}
        category={activeSlide ? activeSlide.category : undefined}
        sourceLabel={activeSlide ? activeSlide.folderLabel : undefined}
        onClose={() => setActiveSlideIndex(null)}
        onPrev={handlePrevSlide}
        onNext={handleNextSlide}
        hasPrev={activeSlideIndex !== null && activeSlideIndex > 0}
        hasNext={activeSlideIndex !== null && activeSlideIndex < filteredSlides.length - 1}
      />
    </div>
  );
}
