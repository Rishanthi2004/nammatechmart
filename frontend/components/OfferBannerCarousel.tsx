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
    topBar: "from-[#3478DB] via-[#60A5FA] to-[#10B981]",
    cardBorder: "border-[#C6DAFC]",
    eyebrowBg: "bg-[#E8F1FF] border-[#93C5FD] text-[#1D4ED8]",
    highlightText: "text-[#3478DB]",
    calloutBg: "bg-[#E8F1FF] border-[#C6DAFC]",
    calloutAccent: "text-[#3478DB]",
    stageBg: "bg-[#E8F1FF]/70 border-[#C6DAFC]",
    quoteBtn: "border-[#93C5FD] bg-white text-[#3478DB] hover:bg-[#E8F1FF]",
  },
  {
    topBar: "from-[#7C3AED] via-[#3478DB] to-[#F43F5E]",
    cardBorder: "border-[#DDD6FE]",
    eyebrowBg: "bg-[#F2EAFE] border-[#C4B5FD] text-[#6D28D9]",
    highlightText: "text-[#7C3AED]",
    calloutBg: "bg-[#F2EAFE] border-[#DDD6FE]",
    calloutAccent: "text-[#6D28D9]",
    stageBg: "bg-[#F2EAFE]/70 border-[#DDD6FE]",
    quoteBtn: "border-[#C4B5FD] bg-white text-[#6D28D9] hover:bg-[#F2EAFE]",
  },
  {
    topBar: "from-[#059669] via-[#10B981] to-[#3478DB]",
    cardBorder: "border-[#A7F3D0]",
    eyebrowBg: "bg-[#E7F7F0] border-[#6EE7B7] text-[#047857]",
    highlightText: "text-[#059669]",
    calloutBg: "bg-[#E7F7F0] border-[#A7F3D0]",
    calloutAccent: "text-[#047857]",
    stageBg: "bg-[#E7F7F0]/70 border-[#A7F3D0]",
    quoteBtn: "border-[#6EE7B7] bg-white text-[#047857] hover:bg-[#E7F7F0]",
  },
  {
    topBar: "from-[#F29935] via-[#EA580C] to-[#3478DB]",
    cardBorder: "border-[#FDE68A]",
    eyebrowBg: "bg-[#FFF4D9] border-[#FCD34D] text-[#92400E]",
    highlightText: "text-[#EA580C]",
    calloutBg: "bg-[#FFF4D9] border-[#FDE68A]",
    calloutAccent: "text-[#D97706]",
    stageBg: "bg-[#FFF4D9]/70 border-[#FDE68A]",
    quoteBtn: "border-[#FCD34D] bg-white text-[#92400E] hover:bg-[#FFF4D9]",
  },
] as const;

function getPaletteForBanner(theme: HeroOfferBanner["theme"], index: number) {
  switch (theme) {
    case "warm-light":
      return BANNER_PALETTES[0];
    case "slate":
      return BANNER_PALETTES[1];
    case "mint":
      return BANNER_PALETTES[2];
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
      <div
        className={`relative overflow-hidden rounded-3xl border ${palette.cardBorder} bg-white shadow-[0_18px_42px_rgba(30,41,59,0.09)] transition-colors duration-300`}
      >
        {/* Colourful Top Gradient Accent Bar */}
        <div className={`h-2 w-full bg-gradient-to-r ${palette.topBar}`} />

        {/* Left / Right Slider Controls */}
        {banners.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous offer banner"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#DCE6F2] bg-white/95 text-[#1E293B] shadow-md hover:bg-[#3478DB] hover:text-white hover:border-[#3478DB] transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next offer banner"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#DCE6F2] bg-white/95 text-[#1E293B] shadow-md hover:bg-[#3478DB] hover:text-white hover:border-[#3478DB] transition-all cursor-pointer"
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
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${palette.eyebrowBg}`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{active.eyebrow}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4D9] border border-[#FDE68A] px-2.5 py-1 text-[11px] font-bold text-[#92400E]">
                  <Clock className="h-3 w-3 text-[#D97706]" />
                  <span>Limited Time Offer</span>
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-[#1E293B]">
                  {active.title}{" "}
                  <span className={palette.highlightText}>
                    {active.highlight}
                  </span>
                </h3>
                <p className="max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed">
                  {active.subtitle}
                </p>
              </div>

              {/* Highlighted Savings & Offer Callout */}
              <div
                className={`inline-flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-2xl border px-4 py-3 ${palette.calloutBg}`}
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                    {active.badgeTop}
                  </p>
                  <p
                    className={`text-base sm:text-lg font-extrabold ${palette.calloutAccent}`}
                  >
                    {active.badgeBottom}
                  </p>
                </div>
                <span className="hidden sm:block h-8 w-px bg-black/10" />
                <p className="text-xs text-slate-600 font-medium">
                  {active.termsNote}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={active.ctaHref}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#3478DB] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#3478DB]/20 hover:bg-[#2663BE] transition-all"
                >
                  <span>Shop Offer</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={active.ctaHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE6F2] bg-[#F8FAFC] px-4 py-3 text-xs sm:text-sm font-bold text-[#1E293B] hover:border-[#3478DB] hover:bg-[#E8F1FF]/60 hover:text-[#3478DB] transition-all"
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
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-3 text-xs sm:text-sm font-bold transition-all ${palette.quoteBtn}`}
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
                className={`group relative block overflow-hidden rounded-2xl border p-2.5 shadow-sm hover:shadow-md transition-all ${palette.stageBg}`}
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
                    ? "w-8 bg-[#3478DB]"
                    : "w-2.5 bg-[#C6DAFC] hover:bg-[#3478DB]"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
