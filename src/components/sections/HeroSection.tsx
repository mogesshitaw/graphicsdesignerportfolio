"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Award, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { profileData } from "@/data/profile";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32">
      {/* Decorative background shapes */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-neutral-200/80 shadow-xs"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-neutral-800 tracking-wide uppercase">
                {profileData.availability.label}
              </span>
              <span className="text-neutral-300">|</span>
              <span className="text-xs text-neutral-500 hidden sm:inline">
                {profileData.availability.noticeText}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-primary tracking-tight leading-[1.08]">
                Turning Ideas Into{" "}
                <span className="relative inline-block text-accent">
                  Visual
                  {/* Subtle underline SVG */}
                  <svg
                    className="absolute -bottom-2 left-0 w-full text-accent/30"
                    viewBox="0 0 250 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 9C60 3 180 3 247 9"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                Experiences.
              </h1>
              <p className="text-lg md:text-xl text-neutral-600 max-w-2xl leading-relaxed pt-2">
                {profileData.bio}
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Button href="/portfolio" variant="primary" size="lg" icon>
                View My Work
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Let's Talk
              </Button>
            </motion.div>

            {/* Social Proof Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="pt-6 border-t border-neutral-200/80 grid grid-cols-3 gap-6 max-w-lg"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-primary">
                  {profileData.stats.yearsExperience}+
                </div>
                <div className="text-xs sm:text-sm text-neutral-500 font-medium">
                  Year of Craft
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-primary">
                  {profileData.stats.completedProjects}+
                </div>
                <div className="text-xs sm:text-sm text-neutral-500 font-medium">
                  Projects Delivered
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-primary">
                  {profileData.stats.onTimeDelivery}%
                </div>
                <div className="text-xs sm:text-sm text-neutral-500 font-medium">
                  On-Time Rate
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Visual / Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/20 via-neutral-200/50 to-transparent -rotate-2 -z-10" />

              {/* Main Image Card */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-neutral-900 shadow-2xl border-4 border-white">
                <Image
                  src={profileData.heroImage}
                  alt={profileData.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Bottom Card Overlay */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Featured Masterpiece
                  </span>
                  <h3 className="font-bold text-lg leading-tight">
                    Editorial &amp; Brand Systems
                  </h3>
                  <p className="text-xs text-neutral-300">
                    Handcrafted typography, logos &amp; luxury print collateral.
                  </p>
                </div>
              </div>

              {/* Floating Badge 1: 1+ Year Experience */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 bg-white p-3.5 sm:p-4 rounded-2xl shadow-xl border border-neutral-100 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500 font-medium">Design Craft</div>
                  <div className="text-sm font-bold text-primary">1+ Year Pro</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: 35+ Projects */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -right-6 bg-white p-3.5 sm:p-4 rounded-2xl shadow-xl border border-neutral-100 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500 font-medium">Proven Track</div>
                  <div className="text-sm font-bold text-primary">{profileData.stats.completedProjects}+ Projects</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
