"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail, Phone, MessageSquare, Heart } from "lucide-react";
import { profileData } from "@/data/profile";
import { servicesData } from "@/data/services";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-white pt-20 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-neutral-800">
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center font-bold text-sm tracking-tighter">
                AG
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight uppercase">
                  {profileData.brandName}
                </span>
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {profileData.title}
                </span>
              </div>
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed max-w-md">
              {profileData.bio}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={profileData.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-800 border border-neutral-700 text-neutral-300 text-xs font-medium hover:bg-neutral-700 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-accent" />
                <span>Email Amanuel</span>
              </a>
              <a
                href={`tel:${profileData.contact.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-800 border border-neutral-700 text-neutral-300 text-xs font-medium hover:bg-neutral-700 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-accent" />
                <span>
                  {profileData.contact.displayPhone}
                  {profileData.contact.displaySecondaryPhone
                    ? ` / ${profileData.contact.displaySecondaryPhone}`
                    : ""}
                </span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-neutral-300 hover:text-accent transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-neutral-300 hover:text-accent transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-neutral-300 hover:text-accent transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-neutral-300 hover:text-accent transition-colors"
                >
                  About Me
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-neutral-300 hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400">
              Expertise
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesData.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services`}
                    className="text-neutral-300 hover:text-accent transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contacts & Socials */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              {profileData.socialLinks.behance && (
                <li>
                  <a
                    href={profileData.socialLinks.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-300 hover:text-accent transition-colors flex items-center justify-between"
                  >
                    <span>Behance</span>
                    <span className="text-xs text-neutral-600">↗</span>
                  </a>
                </li>
              )}
              {profileData.socialLinks.dribbble && (
                <li>
                  <a
                    href={profileData.socialLinks.dribbble}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-300 hover:text-accent transition-colors flex items-center justify-between"
                  >
                    <span>Dribbble</span>
                    <span className="text-xs text-neutral-600">↗</span>
                  </a>
                </li>
              )}
              {profileData.socialLinks.instagram && (
                <li>
                  <a
                    href={profileData.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-300 hover:text-accent transition-colors flex items-center justify-between"
                  >
                    <span>Instagram (@amanu.1921)</span>
                    <span className="text-xs text-neutral-600">↗</span>
                  </a>
                </li>
              )}
              {profileData.socialLinks.linkedin && (
                <li>
                  <a
                    href={profileData.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-300 hover:text-accent transition-colors flex items-center justify-between"
                  >
                    <span>LinkedIn</span>
                    <span className="text-xs text-neutral-600">↗</span>
                  </a>
                </li>
              )}
              {profileData.socialLinks.telegram && (
                <li>
                  <a
                    href={profileData.socialLinks.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-300 hover:text-accent transition-colors flex items-center justify-between"
                  >
                    <span>Telegram</span>
                    <span className="text-xs text-neutral-600">↗</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <span>
              &copy; {new Date().getFullYear()} {profileData.brandName}. All rights reserved.
            </span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="hidden sm:inline">Crafted with precision &amp; passion.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-neutral-400">
              Addis Ababa, Ethiopia &bull; Worldwide Delivery
            </span>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-neutral-800 hover:bg-accent text-white transition-all duration-300 group"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
