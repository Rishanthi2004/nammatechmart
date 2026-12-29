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

export function OfferBannerCarousel({ banners }: OfferBannerCarouselProps) {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const safeIndex =
    banners.length > 0 && activeIndex < banners.length ? activeIndex : 0;
  const active = banners[safeIndex];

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
      <div className="relative overflow-hidden rounded-3xl border border-[#D9E1EA] bg-white shadow-[0_14px_38px_rgba(36,54,75,0.08)]">
        {/* Subtle Ice Blue Top Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#3478C8] via-[#6AA6EA] to-[#3478C8]" />

        {/* Left / Right Slider Controls */}
        {banners.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous offer banner"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#D9E1EA] bg-white/95 text-[#24364B] shadow-md hover:bg-[#3478C8] hover:text-white hover:border-[#3478C8] transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next offer banner"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#D9E1EA] bg-white/95 text-[#24364B] shadow-md hover:bg-[#3478C8] hover:text-white hover:border-[#3478C8] transition-all cursor-pointer"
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
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3FC] border border-[#3478C8]/25 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#3478C8]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{active.eyebrow}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F7FA] border border-[#D9E1EA] px-2.5 py-1 text-[11px] font-semibold text-[#24364B]">
                  <Clock className="h-3 w-3 text-[#3478C8]" />
                  <span>Limited Time Offer</span>
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-[#24364B]">
                  {active.title}{" "}
                  <span className="text-[#3478C8]">{active.highlight}</span>
                </h3>
                <p className="max-w-xl text-sm sm:text-base text-[#24364B]/75 leading-relaxed">
                  {active.subtitle}
                </p>
              </div>

              {/* Highlighted Savings & Offer Callout */}
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-2xl bg-[#EAF3FC] border border-[#D9E1EA] px-4 py-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#24364B]/70">
                    {active.badgeTop}
                  </p>
                  <p className="text-base sm:text-lg font-extrabold text-[#3478C8]">
                    {active.badgeBottom}
                  </p>
                </div>
                <span className="hidden sm:block h-8 w-px bg-[#D9E1EA]" />
                <p className="text-xs text-[#24364B]/70">{active.termsNote}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={active.ctaHref}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#3478C8] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#2862A8] transition-all"
                >
                  <span>Shop Offer</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={active.ctaHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D9E1EA] bg-[#F5F7FA] px-4 py-3 text-xs sm:text-sm font-bold text-[#24364B] hover:border-[#3478C8] hover:text-[#3478C8] transition-all"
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#3478C8]/30 bg-white px-4 py-3 text-xs sm:text-sm font-bold text-[#3478C8] hover:bg-[#EAF3FC] transition-all"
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
                className="group relative block overflow-hidden rounded-2xl border border-[#D9E1EA] bg-[#F5F7FA] p-2.5 shadow-sm hover:border-[#3478C8]/60 transition-all"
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
                    ? "w-8 bg-[#3478C8]"
                    : "w-2.5 bg-[#D9E1EA] hover:bg-[#3478C8]/50"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
