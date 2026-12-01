"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-neutral-200/80 shadow-xs hover:shadow-xl hover:border-neutral-300 transition-all duration-500"
    >
      <Link
        href={`/portfolio/${project.slug}`}
        className="block relative aspect-[4/3] w-full overflow-hidden bg-neutral-100"
      >
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-primary text-xs font-semibold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <span>View Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
          </span>
        </div>

        {/* Category Pill on top */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-primary font-medium text-xs border border-white/40 shadow-xs">
            {project.category}
          </span>
        </div>

        {/* Year Pill */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-2.5 py-1 rounded-full bg-primary/70 backdrop-blur-md text-white font-medium text-xs">
            {project.year}
          </span>
        </div>
      </Link>

      {/* Card Info */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-xl text-primary group-hover:text-accent transition-colors duration-200 leading-snug">
              <Link href={`/portfolio/${project.slug}`}>
                {project.title}
              </Link>
            </h3>
            <Link
              href={`/portfolio/${project.slug}`}
              className="p-2 rounded-full bg-neutral-100 group-hover:bg-accent group-hover:text-white transition-colors duration-300 shrink-0"
              aria-label={`View ${project.title}`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="mt-2.5 text-sm text-neutral-600 line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tools badges */}
        <div className="mt-5 pt-4 border-t border-neutral-100 flex flex-wrap gap-1.5">
          {project.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600 text-[11px] font-medium"
            >
              {tool}
            </span>
          ))}
          {project.tools.length > 3 && (
            <span className="px-1.5 py-0.5 rounded-md bg-neutral-100 text-neutral-500 text-[11px]">
              +{project.tools.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
