"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string | null;
  altText?: string;
  title?: string;
  category?: string;
  sourceLabel?: string;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export function LightboxModal({
  isOpen,
  onClose,
  imageUrl,
  altText = "Artwork preview",
  title,
  category,
  sourceLabel,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev && hasPrev) onPrev();
      if (e.key === "ArrowRight" && onNext && hasNext) onNext();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext, hasPrev, hasNext]);

  return (
    <AnimatePresence>
      {isOpen && imageUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/95 backdrop-blur-md"
        >
          <div
            className="relative max-w-6xl w-full max-h-[95vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="w-full flex items-center justify-between pb-3 text-white">
              <div className="flex items-center gap-2 sm:gap-3 overflow-hidden pr-2">
                <ZoomIn className="w-4 h-4 text-accent shrink-0" />
                <div className="flex items-center gap-2 truncate">
                  <span className="text-sm font-bold tracking-wide truncate">
                    {title || altText}
                  </span>
                  {category && (
                    <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-accent/20 text-accent text-[11px] font-semibold border border-accent/30 shrink-0">
                      {category}
                    </span>
                  )}
                  {sourceLabel && (
                    <span className="hidden md:inline-block px-2 py-0.5 rounded-full bg-white/10 text-neutral-300 text-[10px] font-mono shrink-0">
                      {sourceLabel}
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none shrink-0"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Container with Prev/Next buttons */}
            <div className="relative w-full h-[75vh] sm:h-[80vh] flex items-center justify-center rounded-2xl overflow-hidden bg-black/60 border border-white/10 group">
              <Image
                src={imageUrl}
                alt={altText}
                fill
                className="object-contain"
                sizes="(max-width: 1280px) 95vw, 1200px"
                priority
              />

              {/* Prev Button */}
              {hasPrev && onPrev && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPrev();
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-accent text-white backdrop-blur-sm transition-all duration-200 border border-white/20 focus:outline-none shadow-lg cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Next Button */}
              {hasNext && onNext && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNext();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-accent text-white backdrop-blur-sm transition-all duration-200 border border-white/20 focus:outline-none shadow-lg cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Bottom Keyboard Hint */}
            <div className="w-full pt-3 flex items-center justify-between text-xs text-neutral-400">
              <span className="hidden sm:inline">
                Use Left / Right arrow keys or buttons to navigate slides
              </span>
              <span className="text-right ml-auto">Press ESC to close</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
