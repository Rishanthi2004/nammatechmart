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

export function OfferStripCarousel({ offers }: OfferStripCarouselProps) {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const safeIndex =
    offers.length > 0 && activeIndex < offers.length ? activeIndex : 0;
  const current = offers[safeIndex];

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
      <div className="relative overflow-hidden rounded-2xl border border-[#D9E1EA] bg-white shadow-sm">
        <div className="relative z-10 flex items-center justify-between gap-2 px-3 sm:px-6 py-4 sm:py-5">
          {offers.length > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous offer"
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#D9E1EA] bg-[#F5F7FA] text-[#24364B] hover:bg-[#3478C8] hover:text-white hover:border-[#3478C8] transition-all shrink-0 cursor-pointer"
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
                <div className="relative h-12 w-16 overflow-hidden rounded-xl border border-[#D9E1EA] bg-[#F5F7FA] shrink-0">
                  <Image
                    src={current.bgImage}
                    alt={current.tag}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <span className="inline-block rounded-md bg-[#EAF3FC] px-2 py-0.5 text-[11px] font-extrabold text-[#3478C8]">
                    {current.badgeCode} • {current.tag}
                  </span>
                  <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-[#24364B]/70">
                    <Clock className="h-3 w-3 text-[#3478C8]" />
                    <span>Limited Time Offer</span>
                  </div>
                </div>
              </div>

              {/* Center Offer Title & Description */}
              <div className="space-y-0.5">
                <p className="text-base sm:text-xl font-extrabold text-[#24364B] leading-tight">
                  {current.headlinePrefix}
                  <span className="text-[#3478C8]">
                    {current.headlineHighlight}
                  </span>
                  {current.headlineSuffix}
                </p>
                <p className="text-xs sm:text-sm text-[#24364B]/75">
                  {current.subtext}
                </p>
              </div>

              {/* Right Buttons */}
              <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 shrink-0">
                <Link
                  href="/offers"
                  className="inline-flex items-center rounded-xl border border-[#D9E1EA] bg-[#F5F7FA] px-3.5 py-2 text-xs font-bold text-[#24364B] hover:border-[#3478C8] hover:text-[#3478C8] transition-all"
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
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#3478C8] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#2862A8] transition-all"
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
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#D9E1EA] bg-[#F5F7FA] text-[#24364B] hover:bg-[#3478C8] hover:text-white hover:border-[#3478C8] transition-all shrink-0 cursor-pointer"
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
                    ? "w-6 bg-[#3478C8]"
                    : "w-2 bg-[#D9E1EA] hover:bg-[#3478C8]/50"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
