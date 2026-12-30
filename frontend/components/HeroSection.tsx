"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Layers,
  Headphones,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { RevealOnScroll, SMOOTH_EASE } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

const HERO_THEMES = [
  {
    eyebrow: "BUY SMART. SAVE MORE.",
    word: "Technology",
    subtitle:
      "Explore quality-checked new, refurbished & second-hand laptops, desktops and accessories.",
    href: "/products",
    ctaLabel: "Explore Products",
  },
  {
    eyebrow: "40-POINT QUALITY CHECKED.",
    word: "Laptop",
    subtitle:
      "Dell Latitude, HP EliteBook, Lenovo ThinkPad & ASUS ultrabooks backed by warranty.",
    href: "/laptops",
    ctaLabel: "Browse Laptops",
  },
  {
    eyebrow: "BUILT FOR PERFORMANCE.",
    word: "Gaming PC",
    subtitle:
      "Custom RTX gaming towers and commercial workstation desktops ready for heavy workloads.",
    href: "/gaming-pcs",
    ctaLabel: "Explore Gaming PCs",
  },
  {
    eyebrow: "COMPLETE WORKSTATIONS.",
    word: "Accessories",
    subtitle:
      "QHD IPS monitors, NVMe SSD upgrades, DDR5 RAM, mechanical keyboards and more.",
    href: "/accessories",
    ctaLabel: "Shop Accessories",
  },
] as const;

const HERO_TRUST_BADGES = [
  { icon: ShieldCheck, label: "Quality Checked" },
  { icon: Layers, label: "New & Refurbished" },
  { icon: Headphones, label: "WhatsApp Support" },
];

export function HeroSection() {
  const [themeIndex, setThemeIndex] = useState(0);
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  useEffect(() => {
    const timer = setInterval(() => {
      setThemeIndex((prev) => (prev === HERO_THEMES.length - 1 ? 0 : prev + 1));
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const currentTheme = HERO_THEMES[themeIndex];

  const handlePrev = () => {
    setThemeIndex((prev) => (prev <= 0 ? HERO_THEMES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setThemeIndex((prev) => (prev >= HERO_THEMES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative overflow-hidden bg-[#121417] text-white border-b border-white/10">
      {/* Full-Bleed Dark Studio Hardware Background Image */}
      <Image
        src="/images/hero-studio-bg.jpg"
        alt="NAMMA TECH MART studio workstation laptops, desktop monitor, gaming tower and accessories"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right md:object-center"
      />

      {/* Atmospheric Directional Scrim for razor-sharp text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#121417]/95 via-[#141619]/82 sm:via-[#141619]/65 to-[#141619]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#121417]/90 via-transparent to-[#121417]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#D99B38]/25 blur-3xl animate-aurora"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-6 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12">
        <div className="max-w-xl space-y-4 sm:space-y-6">
          {/* Spaced Eyebrow */}
          <RevealOnScroll direction="left" distance={36} once>
            <AnimatePresence mode="wait">
              <motion.p
                key={`eyebrow-${currentTheme.eyebrow}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.26em] text-[#F3C46D]"
              >
                {currentTheme.eyebrow}
              </motion.p>
            </AnimatePresence>

            {/* Bold Multi-Line Hero Headline */}
            <h1 className="mt-2.5 text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.06] tracking-tight text-white">
              <span className="block">Find the Right</span>
              <span className="block">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`word-${currentTheme.word}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                    className="inline-block bg-gradient-to-r from-[#F3C46D] via-[#D99B38] to-[#E5AE52] bg-clip-text text-transparent"
                  >
                    {currentTheme.word}
                  </motion.span>
                </AnimatePresence>{" "}
                <span className="text-white">for You.</span>
              </span>
            </h1>

            {/* Subtitle */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`sub-${currentTheme.word}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                className="mt-3 max-w-md text-xs sm:text-base leading-relaxed text-neutral-300"
              >
                {currentTheme.subtitle}
              </motion.p>
            </AnimatePresence>

            {/* Sleek Pill Primary + Secondary Glass CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={currentTheme.href}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D99B38] to-[#BD8122] px-6 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(217,155,56,0.35)] hover:brightness-110 active:scale-95 transition-all"
              >
                <span>{currentTheme.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href={getGeneralWhatsAppHref()}
                onClick={() =>
                  recordWhatsAppClick({
                    category: "General",
                    source: "hero_cta",
                  })
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-white backdrop-blur-md hover:bg-white/20 active:scale-95 transition-all"
              >
                <MessageCircle className="h-4 w-4 text-[#F3C46D] shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </RevealOnScroll>
        </div>

        {/* Bottom Hero Bar: 3 Trust Pills Left + Dark Pill Slider Control Right */}
        <div className="mt-10 sm:mt-16 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-7 text-[11px] sm:text-xs font-semibold text-neutral-300">
            {HERO_TRUST_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.label} className="inline-flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#F3C46D]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span>{badge.label}</span>
                </div>
              );
            })}
          </div>

          {/* Dark Glass Carousel Switcher Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121417]/75 px-2.5 py-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous hero slide"
              className="flex h-6 w-6 items-center justify-center rounded-full text-neutral-300 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {HERO_THEMES.map((item, idx) => {
                const isActive = idx === themeIndex;
                return (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => setThemeIndex(idx)}
                    aria-label={`Highlight ${item.word}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-4 bg-[#D99B38]"
                        : "w-1.5 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next hero slide"
              className="flex h-6 w-6 items-center justify-center rounded-full text-neutral-300 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
