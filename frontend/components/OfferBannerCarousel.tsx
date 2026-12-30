"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ArrowRight,
  Flame,
} from "lucide-react";
import type { HeroOfferBanner } from "@/lib/offers";
import { SMOOTH_EASE } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

interface OfferBannerCarouselProps {
  banners: HeroOfferBanner[];
}

function getBannerOverlay(theme: HeroOfferBanner["theme"]) {
  switch (theme) {
    case "warm-light":
      return "from-[#BD8122]/95 via-[#1F2227]/88 to-[#101214]/75";
    case "slate":
      return "from-[#424638]/95 via-[#2E3127]/88 to-[#18181b]/80";
    case "charcoal":
    default:
      return "from-[#272A2E]/95 via-[#141619]/88 to-[#18181b]/75";
  }
}

export function OfferBannerCarousel({ banners }: OfferBannerCarouselProps) {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const safeIndex =
    banners.length > 0 && activeIndex < banners.length ? activeIndex : 0;
  const active = banners[safeIndex];

  useEffect(() => {
    if (banners.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev >= banners.length - 1 ? 0 : prev + 1));
    }, 3200);
    return () => clearInterval(timer);
  }, [banners.length, isPaused]);

  if (!active) return null;

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev <= 0 ? banners.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev >= banners.length - 1 ? 0 : prev + 1));
  };

  const handleSelectDot = (idx: number) => {
    setDirection(idx >= safeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden rounded-3xl border-2 border-[#D99B38] text-white shadow-[0_18px_42px_rgba(109, 114, 87,0.24)]">
        {/* Full-Bleed Background Photography */}
        <Image
          src={active.image}
          alt={active.eyebrow}
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-center transition-transform duration-700 scale-105"
        />

        {/* Colourful Rich Overlay */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-r ${getBannerOverlay(
            active.theme
          )} transition-colors duration-500`}
        />

        {/* Left/Right Slider Arrows */}
        {banners.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous offer banner"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141619] shadow-lg hover:bg-[#D99B38] hover:text-white active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next offer banner"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141619] shadow-lg hover:bg-[#D99B38] hover:text-white active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: direction * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 28 }}
            transition={{ duration: 0.36, ease: SMOOTH_EASE }}
            className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 px-11 sm:px-16 py-6 sm:py-12"
          >
            {/* Left Bold Copy */}
            <div className="lg:col-span-7 space-y-2 sm:space-y-3.5 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D99B38] px-3 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-xs font-black uppercase tracking-wider text-white shadow-md">
                <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>{active.eyebrow}</span>
              </span>

              <h2 className="text-xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08] text-white uppercase drop-shadow-sm">
                {active.title}{" "}
                <span className="text-[#D4D7C5] block sm:inline">
                  {active.highlight}
                </span>
              </h2>

              <p className="hidden sm:block max-w-xl text-sm sm:text-base font-medium leading-relaxed text-white/95">
                {active.subtitle}
              </p>
            </div>

            {/* Right High-Impact Offer Callout Box */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border-2 border-[#D99B38] bg-white p-4 sm:p-6 text-[#141619] shadow-2xl">
                <p className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-[#141619]">
                  {active.badgeTop}
                </p>
                <p className="mt-0.5 sm:mt-1 text-lg sm:text-3xl font-black text-[#D99B38] leading-tight uppercase">
                  {active.badgeBottom}
                </p>
                <p className="hidden sm:block mt-2 text-xs font-medium text-neutral-500">
                  {active.termsNote}
                </p>

                <div className="mt-3 sm:mt-5 flex flex-wrap items-center gap-2">
                  <Link
                    href={active.ctaHref}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#141619] px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#D99B38] active:scale-95 transition-all"
                  >
                    <span>{active.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Link>
                  <a
                    href={getGeneralWhatsAppHref(active.whatsappMessage)}
                    onClick={() =>
                      recordWhatsAppClick({
                        category: "Offers",
                        source: "offer_banner",
                      })
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#D99B38] px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md hover:bg-[#BD8122] active:scale-95 transition-all"
                  >
                    <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span>Grab Offer</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2">
        {banners.map((banner, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <button
              key={banner.id}
              type="button"
              onClick={() => handleSelectDot(idx)}
              aria-label={`View offer banner ${idx + 1}: ${banner.eyebrow}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                isCurrent
                  ? "w-8 bg-[#D99B38]"
                  : "w-2.5 bg-neutral-300 hover:bg-neutral-400"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
