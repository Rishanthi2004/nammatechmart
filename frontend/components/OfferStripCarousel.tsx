"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, Clock } from "lucide-react";
import type { StripOffer } from "@/lib/offers";
import { SMOOTH_EASE } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

interface OfferStripCarouselProps {
  offers: StripOffer[];
}

const STRIP_PALETTES: Record<
  StripOffer["colorTheme"],
  {
    border: string;
    stripBg: string;
    badge: string;
    highlight: string;
    clockColor: string;
  }
> = {
  amber: {
    border: "border-[#E8DFD0]",
    stripBg: "bg-white",
    badge: "bg-[#773F4A] border-[#773F4A] text-white",
    highlight: "text-[#773F4A]",
    clockColor: "text-[#C87955]",
  },
  blue: {
    border: "border-[#E8DFD0]",
    stripBg: "bg-white",
    badge: "bg-[#773F4A] border-[#773F4A] text-white",
    highlight: "text-[#773F4A]",
    clockColor: "text-[#8FAE91]",
  },
  emerald: {
    border: "border-[#E8DFD0]",
    stripBg: "bg-white",
    badge: "bg-[#773F4A] border-[#773F4A] text-white",
    highlight: "text-[#773F4A]",
    clockColor: "text-[#8FAE91]",
  },
  purple: {
    border: "border-[#E8DFD0]",
    stripBg: "bg-white",
    badge: "bg-[#773F4A] border-[#773F4A] text-white",
    highlight: "text-[#773F4A]",
    clockColor: "text-[#C87955]",
  },
};

export function OfferStripCarousel({ offers }: OfferStripCarouselProps) {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const safeIndex =
    offers.length > 0 && activeIndex < offers.length ? activeIndex : 0;
  const current = offers[safeIndex];
  const palette = current
    ? STRIP_PALETTES[current.colorTheme] ?? STRIP_PALETTES.amber
    : STRIP_PALETTES.amber;

  useEffect(() => {
    if (offers.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= offers.length - 1 ? 0 : prev + 1));
    }, 3200);
    return () => clearInterval(timer);
  }, [offers.length, isPaused]);

  if (!current) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? offers.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= offers.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className="space-y-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden rounded-2xl border border-[#F3DEC4] bg-white shadow-sm">
        <div className="relative z-10 flex items-center justify-between gap-2 px-3 sm:px-6 py-4 sm:py-5">
          {offers.length > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous offer"
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F9FAFB] text-[#1E242B] hover:bg-[#F5820D] hover:text-white hover:border-[#F5820D] transition-all shrink-0 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          ) : (
            <span className="w-2" />
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -36 }}
              transition={{ duration: 0.42, ease: SMOOTH_EASE }}
              className="flex-1 flex flex-col md:flex-row items-center justify-between gap-4 px-2 sm:px-4 text-center md:text-left"
            >
              {/* Left Thumbnail + Offer Badge */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="relative h-12 w-16 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] shrink-0">
                  <Image
                    src={current.bgImage}
                    alt={current.tag}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <span className="inline-block rounded-md bg-[#FFF6EB] border border-[#F3DEC4] px-2 py-0.5 text-[11px] font-extrabold text-[#D96E05]">
                    {current.badgeCode} • {current.tag}
                  </span>
                  <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-neutral-600">
                    <Clock className="h-3 w-3 text-[#F5820D]" />
                    <span>Limited Time Offer</span>
                  </div>
                </div>
              </div>

              {/* Center Offer Title & Description */}
              <div className="space-y-0.5">
                <p className="text-base sm:text-xl font-extrabold text-[#1E242B] leading-tight">
                  {current.headlinePrefix}
                  <span className="text-[#F5820D]">
                    {current.headlineHighlight}
                  </span>
                  {current.headlineSuffix}
                </p>
                <p className="text-xs sm:text-sm text-neutral-600">
                  {current.subtext}
                </p>
              </div>

              {/* Right Buttons: Sage secondary View Deal, Terracotta primary Get a Quote */}
              <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 shrink-0">
                <Link
                  href="/offers"
                  className="inline-flex items-center rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-3.5 py-2 text-xs font-bold text-[#1E242B] hover:border-[#F5820D] hover:text-[#D96E05] transition-all"
                >
                  View Deal
                </Link>
                <a
                  href={getGeneralWhatsAppHref(current.whatsappMessage)}
                  onClick={() =>
                    recordWhatsAppClick({
                      category: "Offers",
                      source: "offer_strip",
                    })
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5820D] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#D96E05] transition-all"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Get a Quote</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {offers.length > 1 ? (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next offer"
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F9FAFB] text-[#1E242B] hover:bg-[#F5820D] hover:text-white hover:border-[#F5820D] transition-all shrink-0 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <span className="w-2" />
          )}
        </div>
      </div>

      {/* Pagination Dots */}
      {offers.length > 1 && (
        <div className="flex items-center justify-center gap-1.5">
          {offers.map((offer, idx) => {
            const isCurrent = idx === safeIndex;
            return (
              <button
                key={offer.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View offer ${idx + 1}: ${offer.tag}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  isCurrent
                    ? "w-6 bg-[#F5820D]"
                    : "w-2 bg-[#E5E7EB] hover:bg-[#F5820D]/50"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
