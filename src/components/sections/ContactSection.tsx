"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Send,
  CheckCircle,
  Instagram,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profileData } from "@/data/profile";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Brand Identity Design",
    budget: "$1,000 - $2,500",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formMode, setFormMode] = useState<"formspree" | "mailto">("mailto");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (formMode === "formspree" && profileData.contact.formspreeEndpoint) {
      try {
        const res = await fetch(profileData.contact.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setSubmitted(true);
        } else {
          // Fallback to mailto
          triggerMailto();
        }
      } catch {
        triggerMailto();
      }
    } else {
      triggerMailto();
    }

    setIsSubmitting(false);
  };

  const triggerMailto = () => {
    const subject = encodeURIComponent(
      `New Project Inquiry from ${formData.name}: ${formData.service}`
    );
    const body = encodeURIComponent(
      `Hi Amanuel,\n\nName: ${formData.name}\nEmail: ${formData.email}\nService Interested: ${formData.service}\nBudget Range: ${formData.budget}\n\nProject Details:\n${formData.message}\n\nSent from Portfolio Website.`
    );
    window.location.href = `mailto:${profileData.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <SectionHeading
              badge="Let's Collaborate"
              title="Have An Ambitious Project In Mind?"
              subtitle="Whether you need a full brand overhaul, bespoke packaging, or impactful poster campaigns, I am ready to bring your vision to life."
              className="mb-6"
            />

            {/* Direct Personal Contact Cards */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500 font-semibold uppercase tracking-wider">
                    Direct Phone Numbers
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                    <a
                      href={`tel:${profileData.contact.phone}`}
                      className="text-base font-bold text-primary hover:text-accent transition-colors"
                    >
                      {profileData.contact.displayPhone}
                    </a>
                    {profileData.contact.displaySecondaryPhone && (
                      <>
                        <span className="text-neutral-300">/</span>
                        <a
                          href={`tel:${profileData.contact.secondaryPhone}`}
                          className="text-base font-bold text-primary hover:text-accent transition-colors"
                        >
                          {profileData.contact.displaySecondaryPhone}
                        </a>
                      </>
                    )}
                  </div>
                  <div className="text-xs text-neutral-500">
                    Call {profileData.name} directly
                  </div>
                </div>
              </div>

              <a
                href={profileData.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/60 hover:bg-emerald-100/70 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-emerald-800 font-semibold uppercase tracking-wider">
                    Instant WhatsApp Chat
                  </div>
                  <div className="text-base font-bold text-neutral-900 group-hover:text-emerald-700">
                    {profileData.contact.displayPhone}
                  </div>
                  <div className="text-xs text-neutral-500">Fastest response (Usually under 1 hr)</div>
                </div>
              </a>

              <a
                href={`mailto:${profileData.contact.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-200 hover:bg-neutral-100 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500 font-semibold uppercase tracking-wider">
                    Direct Email
                  </div>
                  <div className="text-base font-bold text-primary group-hover:text-accent transition-colors break-all">
                    {profileData.contact.email}
                  </div>
                  <div className="text-xs text-neutral-500">For formal briefs &amp; RFPs</div>
                </div>
              </a>

              {profileData.socialLinks.instagram && (
                <a
                  href={profileData.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-200 hover:bg-neutral-100 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500 font-semibold uppercase tracking-wider">
                      Instagram
                    </div>
                    <div className="text-base font-bold text-primary group-hover:text-accent transition-colors">
                      @amanu.1921
                    </div>
                    <div className="text-xs text-neutral-500">DM or view latest design reels</div>
                  </div>
                </a>
              )}

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
                <div className="w-12 h-12 rounded-xl bg-neutral-200 text-neutral-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500 font-semibold uppercase tracking-wider">
                    Studio Location
                  </div>
                  <div className="text-base font-bold text-primary">
                    {profileData.contact.location}
                  </div>
                  <div className="text-xs text-neutral-500">Remote &amp; On-Site Collaborations</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
                <div className="w-12 h-12 rounded-xl bg-neutral-200 text-neutral-700 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500 font-semibold uppercase tracking-wider">
                    Studio Working Hours
                  </div>
                  <div className="text-base font-bold text-primary">
                    {profileData.contact.workingHours}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-10 rounded-3xl bg-[#FAFAF7] border border-neutral-200/80 shadow-lg">
              <div className="flex items-center justify-between pb-6 border-b border-neutral-200 mb-6">
                <div>
                  <h3 className="font-bold text-xl text-primary">Send a Project Brief</h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Static-site verified &bull; Direct mail client or Formspree integration
                  </p>
                </div>
                {/* Method selector */}
                <div className="flex items-center gap-1 bg-neutral-200/70 p-1 rounded-lg text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setFormMode("mailto")}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      formMode === "mailto"
                        ? "bg-white text-primary font-bold shadow-xs"
                        : "text-neutral-600 hover:text-primary"
                    }`}
                  >
                    Email Client
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormMode("formspree")}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      formMode === "formspree"
                        ? "bg-white text-primary font-bold shadow-xs"
                        : "text-neutral-600 hover:text-primary"
                    }`}
                  >
                    Direct Form
                  </button>
                </div>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-primary">Inquiry Prepared!</h4>
                  <p className="text-sm text-neutral-600 max-w-md mx-auto">
                    Thank you, {formData.name}. Your project details have been formulated. I look forward to connecting and discussing your visual goals.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Elena Rostova"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 focus:outline-none focus:border-accent text-sm text-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="elena@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 focus:outline-none focus:border-accent text-sm text-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                        Service Required
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 focus:outline-none focus:border-accent text-sm text-primary transition-colors"
                      >
                        <option>Brand Identity Design</option>
                        <option>Logo Design</option>
                        <option>Social Media Design</option>
                        <option>Poster &amp; Flyer Design</option>
                        <option>Business Card Design</option>
                        <option>Banner &amp; Billboard Design</option>
                        <option>Packaging Design</option>
                        <option>T-shirt Design</option>
                        <option>Editorial &amp; Print Design</option>
                        <option>Other / Full Package</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                        Estimated Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) =>
                          setFormData({ ...formData, budget: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 focus:outline-none focus:border-accent text-sm text-primary transition-colors"
                      >
                        <option>&lt; $500</option>
                        <option>$500 - $1,000</option>
                        <option>$1,000 - $2,500</option>
                        <option>$2,500 - $5,000</option>
                        <option>$5,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                      Project Details &amp; Timeline *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Briefly describe your company, goals, target audience, and preferred deliverables..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 focus:outline-none focus:border-accent text-sm text-primary transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-colors shadow-md shadow-accent/20 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isSubmitting
                        ? "Preparing Inquiry..."
                        : formMode === "formspree"
                        ? "Submit Project Brief"
                        : "Open In Your Email Client"}
                    </span>
                  </button>

                  <p className="text-[11px] text-center text-neutral-500">
                    Static site compatible: Your message will directly compose in your email client or submit via Formspree API. Zero spam guaranteed.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
