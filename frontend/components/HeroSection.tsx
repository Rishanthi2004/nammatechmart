"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  Cpu,
  Laptop,
  Monitor,
  Gamepad2,
} from "lucide-react";
import {
  InteractiveCard,
  RevealOnScroll,
  SMOOTH_EASE,
} from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

const HERO_THEMES = [
  {
    eyebrow: "BUY SMART. SAVE MORE.",
    word: "Computer",
    subtitle: "New, refurbished, and used laptops, desktops & accessories.",
  },
  {
    eyebrow: "TESTED BY EXPERTS.",
    word: "Laptop",
    subtitle: "Dell, HP, Lenovo & ASUS laptops ready for work or study.",
  },
  {
    eyebrow: "BUILT FOR YOU.",
    word: "Gaming PC",
    subtitle: "Custom PCs for smooth gaming and video editing.",
  },
  {
    eyebrow: "EASY UPGRADES.",
    word: "Accessory",
    subtitle: "Monitors, keyboards, SSD storage & RAM.",
  },
] as const;

const STATIC_WORDS = ["Find", "the", "Right"];

export function HeroSection() {
  const [themeIndex, setThemeIndex] = useState(0);
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  useEffect(() => {
    const timer = setInterval(() => {
      setThemeIndex((prev) => (prev === HERO_THEMES.length - 1 ? 0 : prev + 1));
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const currentTheme = HERO_THEMES[themeIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F7F4EA] to-[#E8DFD0]/70 border-b border-[#E8DFD0]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#8FAE91]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#C87955]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Copy Column: Smooth Slide In From Left */}
          <RevealOnScroll
            direction="left"
            distance={44}
            once
            className="lg:col-span-6 space-y-3.5 sm:space-y-5"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={`eyebrow-${currentTheme.eyebrow}`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.32, ease: SMOOTH_EASE }}
                className="inline-block rounded-full bg-white border border-[#8FAE91]/70 px-3 py-1 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#343D35] shadow-2xs"
              >
                {currentTheme.eyebrow}
              </motion.p>
            </AnimatePresence>

            <h1 className="text-[28px] sm:text-4xl lg:text-[50px] font-extrabold leading-[1.12] tracking-tight text-[#343D35]">
              {STATIC_WORDS.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: SMOOTH_EASE,
                  }}
                  className="inline-block mr-2 sm:mr-2.5"
                >
                  {word}
                </motion.span>
              ))}
              <AnimatePresence mode="wait">
                <motion.span
                  key={`word-${currentTheme.word}`}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 18 }}
                  transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                  className="relative inline-block mr-2 sm:mr-2.5 text-gradient-flow"
                >
                  {currentTheme.word}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-1 h-1 rounded-full bg-gradient-to-r from-[#8FAE91] to-[#C87955] opacity-75"
                  />
                </motion.span>
              </AnimatePresence>
              <motion.span
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.24, ease: SMOOTH_EASE }}
                className="inline-block mr-2 sm:mr-2.5"
              >
                for
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: SMOOTH_EASE }}
                className="inline-block"
              >
                You.
              </motion.span>
            </h1>

            <AnimatePresence mode="wait">
              <motion.p
                key={`sub-${currentTheme.word}`}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 14 }}
                transition={{ duration: 0.32, ease: SMOOTH_EASE }}
                className="max-w-lg text-sm sm:text-lg leading-relaxed text-[#343D35]/75"
              >
                {currentTheme.subtitle}
              </motion.p>
            </AnimatePresence>

            <div className="flex items-center gap-1.5">
              {HERO_THEMES.map((item, idx) => (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => setThemeIndex(idx)}
                  aria-label={`Highlight ${item.word}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === themeIndex
                      ? "w-7 bg-[#8FAE91]"
                      : "w-2 bg-[#E8DFD0] hover:bg-[#8FAE91]/60"
                  }`}
                />
              ))}
            </div>

            {/* Primary & Secondary CTAs: Terracotta primary, Sage secondary */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-[#C87955] px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#C87955]/25 hover:bg-[#B36744] hover:-translate-y-0.5 transition-all"
              >
                <span>View Products</span>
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
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-[#8FAE91] bg-[#8FAE91]/20 px-3.5 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-bold text-[#343D35] shadow-xs hover:bg-[#8FAE91] hover:text-white transition-all"
              >
                <MessageCircle className="h-4 w-4 text-[#343D35] group-hover:text-white shrink-0" />
                <span>Contact Us</span>
              </a>
            </div>

            {/* Quick Category Chips */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 pt-0.5">
              <Link
                href="/laptops"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#E8DFD0] bg-white px-3 py-1.5 text-xs font-semibold text-[#343D35] hover:border-[#8FAE91] hover:bg-[#8FAE91]/15 transition-all"
              >
                <Laptop className="h-3.5 w-3.5 text-[#8FAE91]" />
                <span>Laptops</span>
              </Link>
              <Link
                href="/desktops"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#E8DFD0] bg-white px-3 py-1.5 text-xs font-semibold text-[#343D35] hover:border-[#8FAE91] hover:bg-[#8FAE91]/15 transition-all"
              >
                <Cpu className="h-3.5 w-3.5 text-[#8FAE91]" />
                <span>Desktops</span>
              </Link>
              <Link
                href="/gaming-pcs"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#E8DFD0] bg-white px-3 py-1.5 text-xs font-semibold text-[#343D35] hover:border-[#8FAE91] hover:bg-[#8FAE91]/15 transition-all"
              >
                <Gamepad2 className="h-3.5 w-3.5 text-[#8FAE91]" />
                <span>Gaming PCs</span>
              </Link>
              <Link
                href="/products?category=Monitors"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#E8DFD0] bg-white px-3 py-1.5 text-xs font-semibold text-[#343D35] hover:border-[#8FAE91] hover:bg-[#8FAE91]/15 transition-all"
              >
                <Monitor className="h-3.5 w-3.5 text-[#8FAE91]" />
                <span>Monitors</span>
              </Link>
            </div>
          </RevealOnScroll>

          {/* Right Interactive 3-Tile Showcase: Smooth Slide In From Right */}
          <RevealOnScroll
            direction="right"
            distance={44}
            delayMs={100}
            once
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-2.5 sm:gap-4">
              <InteractiveCard className="col-span-6 sm:col-span-7 rounded-2xl">
                <Link
                  href="/laptops"
                  className="group relative block h-full min-h-[150px] sm:min-h-[260px] overflow-hidden rounded-2xl border border-[#E8DFD0] bg-white shadow-md hover:border-[#8FAE91] transition-all"
                >
                  <div className="relative h-full min-h-[150px] sm:min-h-[260px] w-full bg-[#F7F4EA]">
                    <Image
                      src="/images/prod-asus-laptop.jpg"
                      alt="New and certified refurbished laptops"
                      fill
                      priority
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 30vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-md border-t border-[#E8DFD0] p-2.5 sm:p-4 text-[#343D35]">
                      <span className="inline-block rounded-full bg-[#8FAE91]/20 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#343D35]">
                        Laptops
                      </span>
                      <p className="mt-1 text-xs sm:text-sm font-bold flex items-center justify-between">
                        <span className="truncate">New &amp; Refurbished</span>
                        <ArrowRight className="hidden sm:block h-4 w-4 text-[#C87955] transition-transform group-hover:translate-x-1" />
                      </p>
                    </div>
                  </div>
                </Link>
              </InteractiveCard>

              <div className="col-span-6 sm:col-span-5 grid grid-cols-1 gap-2.5 sm:gap-4">
                <InteractiveCard className="rounded-2xl">
                  <Link
                    href="/gaming-pcs"
                    className="group relative block overflow-hidden rounded-2xl border border-[#E8DFD0] bg-white shadow-md hover:border-[#8FAE91] transition-all"
                  >
                    <div className="relative aspect-[16/9] sm:aspect-[4/3] w-full bg-[#F7F4EA]">
                      <Image
                        src="/images/prod-gaming-pc.jpg"
                        alt="Custom RTX Gaming PCs"
                        fill
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-md border-t border-[#E8DFD0] p-2 sm:p-3 text-[#343D35]">
                        <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-wider text-[#C87955]">
                          Custom Rigs
                        </span>
                        <p className="text-xs sm:text-sm font-bold">
                          Gaming PCs
                        </p>
                      </div>
                    </div>
                  </Link>
                </InteractiveCard>

                <InteractiveCard className="rounded-2xl">
                  <Link
                    href="/products?category=Monitors"
                    className="group relative block overflow-hidden rounded-2xl border border-[#E8DFD0] bg-white shadow-md hover:border-[#8FAE91] transition-all"
                  >
                    <div className="relative aspect-[16/9] sm:aspect-[4/3] w-full bg-[#F7F4EA]">
                      <Image
                        src="/images/prod-monitor.jpg"
                        alt="QHD Monitors and Accessories"
                        fill
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-md border-t border-[#E8DFD0] p-2 sm:p-3 text-[#343D35]">
                        <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-wider text-[#6E9070]">
                          Displays
                        </span>
                        <p className="text-xs sm:text-sm font-bold">
                          Monitors &amp; Gear
                        </p>
                      </div>
                    </div>
                  </Link>
                </InteractiveCard>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
