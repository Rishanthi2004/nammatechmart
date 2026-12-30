"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  Cpu,
} from "lucide-react";
import { InteractiveCard, SMOOTH_EASE } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

interface ShowcaseModel {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badgeLeft: string;
  badgeTopRight: string;
  badgeBottomRight: string;
  image: string;
  href: string;
  whatsappText: string;
}

const SHOWCASE_MODELS: ShowcaseModel[] = [
  {
    id: "latitude",
    eyebrow: "CERTIFIED REFURBISHED SERIES",
    title: "DELL LATITUDE 5430",
    subtitle:
      "40-point technician verified enterprise ultrabooks with clean Grade-A chassis, healthy battery, and store hardware warranty.",
    badgeLeft: "12th Gen Intel Core i5 • 16GB RAM",
    badgeTopRight: "40-Point Diagnostic Check",
    badgeBottomRight: "Up to 6 Months Store Warranty",
    image: "/images/prod-dell-latitude.jpg",
    href: "/product/dell-latitude-5430-i5-12th",
    whatsappText:
      "Hi NAMMA TECH MART, I want to enquire about the Certified Refurbished Dell Latitude 5430.",
  },
  {
    id: "elitebook",
    eyebrow: "EXECUTIVE BUSINESS HARDWARE",
    title: "HP ELITEBOOK 840 G8",
    subtitle:
      "CNC-aluminum business laptop stress-tested for thermal stability, NVMe speed, display clarity, and reliable daily office work.",
    badgeLeft: "Intel Core i7 • NVMe Gen4 SSD",
    badgeTopRight: "Clean Grade-A Chassis",
    badgeBottomRight: "Tested Battery & Original Charger",
    image: "/images/prod-hp-elitebook.jpg",
    href: "/product/hp-elitebook-840-g8-i7",
    whatsappText:
      "Hi NAMMA TECH MART, please share details for the Refurbished HP EliteBook 840 G8.",
  },
  {
    id: "thinkpad",
    eyebrow: "ENTERPRISE WORKHORSE",
    title: "LENOVO THINKPAD T14",
    subtitle:
      "Legendary ThinkPad keyboard durability paired with commercial security, verified ports, and flexible upgrade options.",
    badgeLeft: "Multi-Port Docks • FHD IPS Display",
    badgeTopRight: "Verified Component Health",
    badgeBottomRight: "Second-Hand & Refurbished Tiers",
    image: "/images/prod-lenovo-thinkpad.jpg",
    href: "/product/lenovo-thinkpad-t14-gen2",
    whatsappText:
      "Hi NAMMA TECH MART, please share available ThinkPad T14 refurbished & second-hand units.",
  },
];

export function RefurbishedSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const active = SHOWCASE_MODELS[selectedIndex];

  const titleWords = active.title.split(" ");
  const subtitleWords = active.subtitle.split(" ");

  return (
    <section className="py-8 sm:py-14 bg-[#F4F5F7] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two Interlocking Diagonal Panels (White Left + Black Right) Coming From Opposite Sides */}
        <div className="relative flex flex-col lg:flex-row items-stretch rounded-3xl overflow-hidden border border-neutral-200/90 bg-gradient-to-b from-[#F29935] via-[#F29935]/75 to-[#DF8520] shadow-[0_24px_60px_rgba(20,22,25,0.12)]">
          {/* LEFT PANEL: White Card With Slanted Right Edge Sliding In From Left */}
          <motion.div
            initial={{ opacity: 0, x: -76 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{
              once: false,
              amount: "some",
              margin: "-20px 0px -20px 0px",
            }}
            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
            className="w-full lg:w-[54%] lg:[clip-path:polygon(0_0,100%_0,calc(100%-84px)_100%,0_100%)] bg-white p-6 sm:p-10 lg:py-12 lg:pl-12 lg:pr-24 flex flex-col justify-center space-y-5 relative z-10"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F29935]/30 bg-[#F4F5F7] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#F29935]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F29935]" />
                <span>Refurbished &amp; Second-Hand</span>
              </span>
            </div>

            <AnimatePresence mode="wait">
              <div key={active.id} className="space-y-3">
                {/* Eyebrow */}
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                  className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F29935]"
                >
                  {active.eyebrow}
                </motion.p>

                {/* Word-by-Word Title Animation */}
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-tight text-[#141619] leading-tight uppercase flex flex-wrap gap-x-2.5 gap-y-1">
                  {titleWords.map((word, idx) => (
                    <motion.span
                      key={`${active.id}-tw-${idx}`}
                      initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      viewport={{ once: false, amount: "some" }}
                      transition={{
                        duration: 0.38,
                        delay: 0.14 + idx * 0.1,
                        ease: SMOOTH_EASE,
                      }}
                      className={
                        idx === titleWords.length - 1
                          ? "inline-block text-[#F29935]"
                          : "inline-block"
                      }
                    >
                      {word}
                    </motion.span>
                  ))}
                </h2>

                {/* Word-by-Word Subtitle Animation */}
                <p className="text-sm leading-relaxed text-neutral-600 max-w-md flex flex-wrap gap-x-1">
                  {subtitleWords.map((word, idx) => (
                    <motion.span
                      key={`${active.id}-sw-${idx}`}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: "some" }}
                      transition={{
                        duration: 0.26,
                        delay: 0.28 + idx * 0.025,
                        ease: SMOOTH_EASE,
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
                </p>
              </div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold text-neutral-600">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F5F7] border border-neutral-200 px-2.5 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#F29935]" />
                <span>Tested Hardware</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F5F7] border border-neutral-200 px-2.5 py-1.5">
                <Cpu className="h-3.5 w-3.5 text-[#F29935]" />
                <span>Warranty Covered</span>
              </span>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={getGeneralWhatsAppHref(active.whatsappText)}
                onClick={() =>
                  recordWhatsAppClick({
                    category: "Refurbished Laptops",
                    source: "refurbished_showcase",
                  })
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enquire on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-300 bg-white text-[#141619] hover:border-[#F29935] hover:bg-[#F4F5F7] hover:text-[#F29935] active:scale-95 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
              </a>

              <Link
                href={active.href}
                className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[#F29935] px-6 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-[#F29935]/25 hover:bg-[#DF8520] active:scale-95 transition-all"
              >
                <span>View Device</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/laptops?condition=Refurbished"
                className="text-xs font-bold text-[#141619] hover:text-[#F29935] underline underline-offset-4 px-1"
              >
                All Refurbished
              </Link>
            </div>
          </motion.div>

          {/* RIGHT PANEL: Black Card With Matching Slanted Left Edge Sliding In From Right */}
          <motion.div
            initial={{ opacity: 0, x: 76 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{
              once: false,
              amount: "some",
              margin: "-20px 0px -20px 0px",
            }}
            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
            className="w-full lg:w-[calc(46%+84px)] lg:-ml-[82px] lg:[clip-path:polygon(84px_0,100%_0,100%_100%,0_100%)] relative bg-gradient-to-br from-[#141619] via-[#101214] to-[#0B0C0E] p-6 sm:p-10 lg:py-12 lg:pl-28 lg:pr-12 text-white flex flex-col justify-between gap-6 overflow-hidden"
          >
            {/* Warm Logo Orange Studio Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[#F29935]/20 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-center justify-center pt-1">
              {/* Top-Right Spec Callout Pointer */}
              <div className="hidden sm:flex items-center gap-2 self-end mb-3 text-[11px] font-medium text-neutral-300">
                <span className="h-px w-8 bg-white/35" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F29935]" />
                <span>{active.badgeTopRight}</span>
              </div>

              {/* Center Hardware Stage */}
              <InteractiveCard className="w-full max-w-[400px] rounded-2xl" maxTilt={4}>
                <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.image}
                      initial={{ opacity: 0, scale: 0.96, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 1.03, y: -8 }}
                      transition={{ duration: 0.34, ease: SMOOTH_EASE }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={active.image}
                        alt={active.title}
                        fill
                        sizes="(max-width: 1024px) 90vw, 420px"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <span aria-hidden="true" className="shine-sweep" />
                </div>
              </InteractiveCard>

              {/* Bottom Callouts padded safely inside dark panel away from diagonal cut */}
              <div className="w-full flex flex-wrap items-center justify-between gap-2 mt-4 lg:pl-4 text-[11px] font-medium text-neutral-300">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F29935]" />
                  <span>{active.badgeLeft}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="hidden sm:inline-block h-px w-8 bg-white/30" />
                  <span>{active.badgeBottomRight}</span>
                </span>
              </div>
            </div>

            {/* Bottom-Right 3 Interactive Thumbnail Switchers */}
            <div className="relative z-10 flex items-center justify-center lg:justify-end gap-3 pt-1">
              {SHOWCASE_MODELS.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`Preview ${item.title}`}
                    className={`group relative h-14 w-16 sm:h-16 sm:w-20 overflow-hidden rounded-xl border-2 bg-white/10 transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#F29935] ring-2 ring-[#F29935]/40 scale-105"
                        : "border-white/15 opacity-70 hover:opacity-100 hover:border-white/40"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
