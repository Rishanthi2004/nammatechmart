"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import type { StripOffer } from "@/lib/offers";
import { SMOOTH_EASE } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

interface OfferStripCarouselProps {
  offers: StripOffer[];
}

function getThemeOverlay(theme: StripOffer["colorTheme"]) {
  switch (theme) {
    case "blue":
      return {
        gradient:
          "from-[#1F2227]/95 via-[#565A44]/88 to-[#6D7257]/90",
        accentText: "text-[#D4D7C5]",
        badgeBg: "bg-white text-[#565A44]",
        ctaBtn:
          "bg-[#D4D7C5] text-[#101214] hover:bg-white hover:text-[#565A44]",
      };
    case "purple":
      return {
        gradient:
          "from-[#1F2227]/95 via-[#353941]/88 to-[#565A44]/90",
        accentText: "text-amber-300",
        badgeBg: "bg-white text-[#272A2E]",
        ctaBtn:
          "bg-amber-300 text-[#16181B] hover:bg-white hover:text-[#272A2E]",
      };
    case "amber":
    default:
      return {
        gradient:
          "from-[#272A2E]/95 via-[#6D7257]/90 to-[#16181B]/95",
        accentText: "text-[#D4D7C5]",
        badgeBg: "bg-white text-[#565A44]",
        ctaBtn:
          "bg-white text-[#16181B] hover:bg-[#16181B] hover:text-white",
      };
  }
}

export function OfferStripCarousel({ offers }: OfferStripCarouselProps) {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const safeIndex =
    offers.length > 0 && activeIndex < offers.length ? activeIndex : 0;
  const current = offers[safeIndex];

  useEffect(() => {
    if (offers.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev >= offers.length - 1 ? 0 : prev + 1));
    }, 2600);
    return () => clearInterval(timer);
  }, [offers.length, isPaused]);

  if (!current) return null;

  const styles = getThemeOverlay(current.colorTheme);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev <= 0 ? offers.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev >= offers.length - 1 ? 0 : prev + 1));
  };

  const handleSelectDot = (idx: number) => {
    setDirection(idx >= safeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <div
      className="space-y-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden rounded-2xl border-2 border-[#6D7257]/70 shadow-[0_14px_32px_rgba(109, 114, 87,0.2)]">
        {/* Full-Bleed Background Image */}
        <Image
          src={current.bgImage}
          alt={current.tag}
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-center transition-transform duration-700 scale-105"
        />

        {/* Colourful Gradient Overlay */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-r ${styles.gradient} transition-colors duration-500`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/15 blur-2xl"
        />

        {/* Foreground Content */}
        <div className="relative z-10 flex items-center justify-between px-2.5 sm:px-6 py-4 sm:py-7 text-white">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous partner offer"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white hover:text-[#16181B] active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 24 }}
              transition={{ duration: 0.32, ease: SMOOTH_EASE }}
              className="flex-1 flex flex-col md:flex-row items-center justify-center gap-2.5 md:gap-8 px-2 sm:px-3 text-center md:text-left"
            >
              {/* Left Bold Badge Pill */}
              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <span
                  className={`inline-flex h-8 sm:h-12 min-w-10 sm:min-w-14 items-center justify-center rounded-xl px-2.5 sm:px-3.5 text-xs sm:text-base font-black tracking-tight shadow-lg ${styles.badgeBg}`}
                >
                  {current.badgeCode}
                </span>
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-white">
                  {current.tag}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="hidden md:block h-12 w-px bg-white/35"
              />

              {/* Center Bold Offer Headline */}
              <div className="space-y-0.5 sm:space-y-1">
                <p className="text-base sm:text-2xl lg:text-3xl font-black text-white leading-tight drop-shadow-xs">
                  {current.headlinePrefix}
                  <span className={styles.accentText}>
                    {current.headlineHighlight}
                  </span>
                  {current.headlineSuffix}
                </p>
                <p className="hidden sm:block text-xs sm:text-sm font-semibold text-white/95">
                  {current.subtext}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="hidden md:block h-12 w-px bg-white/35"
              />

              {/* Right Validity + High-Contrast CTA Pill */}
              <div className="flex items-center md:flex-col md:items-end gap-2.5 sm:gap-2 shrink-0">
                <span className="text-[11px] sm:text-sm font-black uppercase tracking-wide text-white">
                  {current.validity}
                </span>
                <div className="flex items-center gap-2">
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
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-black shadow-md active:scale-95 transition-all ${styles.ctaBtn}`}
                  >
                    <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span>Claim Offer</span>
                  </a>
                  <span className="hidden sm:inline text-[10px] font-semibold text-white/80">
                    {current.terms}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next partner offer"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white hover:text-[#16181B] active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2">
        {offers.map((offer, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <button
              key={offer.id}
              type="button"
              onClick={() => handleSelectDot(idx)}
              aria-label={`View offer ${idx + 1}: ${offer.tag}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                isCurrent
                  ? "w-7 bg-[#6D7257]"
                  : "w-2.5 bg-neutral-300 hover:bg-neutral-400"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
