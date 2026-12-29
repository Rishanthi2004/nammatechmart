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
  Clock,
  Sparkles,
} from "lucide-react";
import type { HeroOfferBanner } from "@/lib/offers";
import { SMOOTH_EASE } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

interface OfferBannerCarouselProps {
  banners: HeroOfferBanner[];
}

const BANNER_PALETTES = [
  {
    topBar: "from-[#773F4A] via-[#C87955] to-[#8FAE91]",
    cardBorder: "border-[#E8DFD0]",
    eyebrowBg: "bg-[#773F4A] border-[#773F4A] text-white",
    highlightText: "text-[#773F4A]",
    calloutBg: "bg-[#F7F4EA] border-[#773F4A]/25",
    calloutAccent: "text-[#773F4A]",
    stageBg: "bg-[#F7F4EA] border-[#E8DFD0]",
  },
  {
    topBar: "from-[#C87955] via-[#773F4A] to-[#8FAE91]",
    cardBorder: "border-[#E8DFD0]",
    eyebrowBg: "bg-[#773F4A] border-[#773F4A] text-white",
    highlightText: "text-[#C87955]",
    calloutBg: "bg-[#F7F4EA] border-[#773F4A]/25",
    calloutAccent: "text-[#773F4A]",
    stageBg: "bg-[#E8DFD0]/70 border-[#E8DFD0]",
  },
] as const;

function getPaletteForBanner(theme: HeroOfferBanner["theme"], index: number) {
  switch (theme) {
    case "warm-light":
      return BANNER_PALETTES[1];
    case "slate":
    case "mint":
    case "charcoal":
    default:
      return BANNER_PALETTES[index % BANNER_PALETTES.length];
  }
}

export function OfferBannerCarousel({ banners }: OfferBannerCarouselProps) {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const safeIndex =
    banners.length > 0 && activeIndex < banners.length ? activeIndex : 0;
  const active = banners[safeIndex];
  const palette = active
    ? getPaletteForBanner(active.theme, safeIndex)
    : BANNER_PALETTES[0];

  useEffect(() => {
    if (banners.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= banners.length - 1 ? 0 : prev + 1));
    }, 3600);
    return () => clearInterval(timer);
  }, [banners.length, isPaused]);

  if (!active) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? banners.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= banners.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#F3DEC4] bg-white shadow-[0_14px_38px_rgba(30,36,43,0.08)]">
        {/* Crisp Logo Orange Top Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#F5820D] via-[#FDBA74] to-[#F5820D]" />

        {/* Left / Right Slider Controls */}
        {banners.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous offer banner"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/95 text-[#1E242B] shadow-md hover:bg-[#F5820D] hover:text-white hover:border-[#F5820D] transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next offer banner"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/95 text-[#1E242B] shadow-md hover:bg-[#F5820D] hover:text-white hover:border-[#F5820D] transition-all cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 36 }}
            transition={{ duration: 0.42, ease: SMOOTH_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-12 sm:px-16 py-6 sm:py-10"
          >
            {/* Left Offer Copy & Highlight Box */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF6EB] border border-[#F5820D]/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D96E05]">
                  <Sparkles className="h-3.5 w-3.5 text-[#F5820D]" />
                  <span>{active.eyebrow}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F9FAFB] border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-semibold text-[#1E242B]">
                  <Clock className="h-3 w-3 text-[#F5820D]" />
                  <span>Limited Time Offer</span>
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-[#1E242B]">
                  {active.title}{" "}
                  <span className="text-[#F5820D]">{active.highlight}</span>
                </h3>
                <p className="max-w-xl text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {active.subtitle}
                </p>
              </div>

              {/* Highlighted Savings & Offer Callout */}
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-2xl bg-[#FFF6EB] border border-[#F3DEC4] px-4 py-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                    {active.badgeTop}
                  </p>
                  <p className="text-base sm:text-lg font-extrabold text-[#D96E05]">
                    {active.badgeBottom}
                  </p>
                </div>
                <span className="hidden sm:block h-8 w-px bg-[#F3DEC4]" />
                <p className="text-xs text-neutral-600">{active.termsNote}</p>
              </div>

              {/* Action Buttons: Terracotta Primary, Sage Green Secondary */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={active.ctaHref}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#F5820D] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#D96E05] transition-all"
                >
                  <span>Shop Offer</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={active.ctaHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-xs sm:text-sm font-bold text-[#1E242B] hover:border-[#F5820D] hover:text-[#D96E05] transition-all"
                >
                  <span>View Deal</span>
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5820D]/35 bg-white px-4 py-3 text-xs sm:text-sm font-bold text-[#D96E05] hover:bg-[#FFF6EB] transition-all"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Get a Quote</span>
                </a>
              </div>
            </div>

            {/* Right Clean Product Showcase Stage */}
            <div className="lg:col-span-5">
              <Link
                href={active.ctaHref}
                className="group relative block overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-2.5 shadow-sm hover:border-[#F5820D]/60 transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                  <Image
                    src={active.image}
                    alt={active.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination Dots */}
      {banners.length > 1 && (
        <div className="flex items-center justify-center gap-2">
          {banners.map((banner, idx) => {
            const isCurrent = idx === safeIndex;
            return (
              <button
                key={banner.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View offer banner ${idx + 1}: ${banner.eyebrow}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  isCurrent
                    ? "w-8 bg-[#F5820D]"
                    : "w-2.5 bg-[#E5E7EB] hover:bg-[#F5820D]/50"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
