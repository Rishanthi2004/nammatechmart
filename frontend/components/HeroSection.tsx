"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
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

type ShowcaseMode = "split" | "dark" | "light";

const HERO_SHOWCASES = [
  {
    id: "laptops",
    eyebrow: "NEW & CERTIFIED REFURBISHED",
    title: "BUSINESS LAPTOPS",
    highlight: "READY TO PERFORM",
    subtitle:
      "ASUS, Dell Latitude, HP EliteBook & Lenovo ThinkPad units — 40-point tested and warranty backed.",
    image: "/images/prod-asus-laptop.jpg",
    thumbLabel: "Laptops",
    href: "/laptops",
    ctaLabel: "Explore Laptops",
    callouts: [
      { label: "40-Point Tested", value: "Thermal, battery & display verified" },
      { label: "RAM & NVMe", value: "Upgrade-ready SSD & memory configs" },
    ],
  },
  {
    id: "gaming",
    eyebrow: "BUILT FOR SPEED & CREATIVITY",
    title: "RTX GAMING PCS",
    highlight: "CUSTOM ENGINEERED",
    subtitle:
      "High-airflow gaming towers and creator workstations tuned for smooth 1440p play and video editing.",
    image: "/images/prod-gaming-pc.jpg",
    thumbLabel: "Gaming PCs",
    href: "/gaming-pcs",
    ctaLabel: "Explore Gaming PCs",
    callouts: [
      { label: "High Airflow", value: "Clean cable & thermal architecture" },
      { label: "GPU Power", value: "GeForce RTX graphics options" },
    ],
  },
  {
    id: "desktops",
    eyebrow: "OFFICE & ENTERPRISE TOWERS",
    title: "DESKTOP WORKSTATIONS",
    highlight: "BUILT FOR DAILY LOAD",
    subtitle:
      "Reliable commercial desktops and compact mini PCs for offices, billing counters, and engineering desks.",
    image: "/images/prod-desktop-pc.jpg",
    thumbLabel: "Desktops",
    href: "/desktops",
    ctaLabel: "Explore Desktops",
    callouts: [
      { label: "Enterprise Grade", value: "Consistent multi-tasking uptime" },
      { label: "Flexible Ports", value: "Multi-display & USB-C ready" },
    ],
  },
  {
    id: "monitors",
    eyebrow: "DISPLAYS & ESSENTIAL GEAR",
    title: "QHD MONITORS",
    highlight: "& PRO ACCESSORIES",
    subtitle:
      "Crisp IPS displays, mechanical keyboards, NVMe storage, and RAM upgrades tested for compatibility.",
    image: "/images/prod-monitor.jpg",
    thumbLabel: "Monitors",
    href: "/products?category=Monitors",
    ctaLabel: "View Displays",
    callouts: [
      { label: "Sharp IPS", value: "Color-accurate FHD & QHD panels" },
      { label: "Fast Upgrades", value: "NVMe SSDs, DDR4 & DDR5 sticks" },
    ],
  },
] as const;

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "40-Point Tested",
    subtitle: "Checked by technicians",
  },
  {
    icon: Sparkles,
    title: "New & Refurbished",
    subtitle: "Clear condition grades",
  },
  {
    icon: CheckCircle2,
    title: "Warranty Included",
    subtitle: "Transparent coverage",
  },
  {
    icon: MessageCircle,
    title: "Direct WhatsApp",
    subtitle: "Live stock & photos",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mode, setMode] = useState<ShowcaseMode>("split");
  const [isPaused, setIsPaused] = useState(false);
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        prev >= HERO_SHOWCASES.length - 1 ? 0 : prev + 1
      );
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = HERO_SHOWCASES[activeIndex];
  const isLightMode = mode === "light";
  const isDarkMode = mode === "dark";
  const isSplitMode = mode === "split";

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative overflow-hidden border-b transition-colors duration-500 ${
        isLightMode
          ? "bg-[#F8FAFC] text-[#0F172A] border-neutral-200"
          : "bg-[#0B1120] text-white border-white/10"
      }`}
    >
      {/* Diagonal Split Backdrop (Default Screenshot-2 Inspired Architecture) */}
      {isSplitMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
        >
          <div
            className="absolute inset-y-0 left-0 w-[56%] bg-white"
            style={{
              clipPath: "polygon(0 0, 100% 0, 84% 100%, 0 100%)",
            }}
          />
        </div>
      )}

      {/* Subtle Ambient Blue Depth Glows */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full blur-3xl transition-opacity duration-500 ${
          isLightMode ? "bg-[#2563EB]/10" : "bg-[#2563EB]/20"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full blur-3xl ${
          isLightMode ? "bg-sky-200/40" : "bg-[#3478C8]/15"
        }`}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-7 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12">
        {/* Top Row: Subtle Brand Strip + Split/Dark/Light Studio Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-7">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${
              isSplitMode
                ? "border-neutral-200 bg-[#F8FAFC] text-[#2563EB] lg:border-neutral-200"
                : isLightMode
                ? "border-neutral-200 bg-white text-[#2563EB]"
                : "border-white/15 bg-white/5 text-sky-300"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span>Namma Tech Mart • Hardware Store</span>
          </div>

          <div
            role="group"
            aria-label="Hero showcase appearance"
            className={`inline-flex items-center gap-1 rounded-full border p-1 text-[11px] font-bold ${
              isLightMode
                ? "border-neutral-200 bg-white text-neutral-600 shadow-xs"
                : "border-white/15 bg-[#0F172A]/85 text-neutral-300 backdrop-blur-md"
            }`}
          >
            {(
              [
                { id: "split", label: "Split" },
                { id: "dark", label: "Dark" },
                { id: "light", label: "Light" },
              ] as const
            ).map((opt) => {
              const selected = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMode(opt.id)}
                  className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                    selected
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "hover:text-[#2563EB]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 12-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          {/* Left Copy & CTA Area */}
          <RevealOnScroll
            direction="left"
            distance={36}
            once
            className="lg:col-span-6 space-y-4 sm:space-y-5 relative z-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.34, ease: SMOOTH_EASE }}
                className="space-y-3 sm:space-y-4"
              >
                <p
                  className={`text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] ${
                    isSplitMode
                      ? "text-sky-300 lg:text-[#2563EB]"
                      : isLightMode
                      ? "text-[#2563EB]"
                      : "text-sky-300"
                  }`}
                >
                  {active.eyebrow}
                </p>

                <h1
                  className={`text-[30px] sm:text-5xl lg:text-[52px] font-black uppercase tracking-tight leading-[1.05] ${
                    isSplitMode
                      ? "text-white lg:text-[#0F172A]"
                      : isLightMode
                      ? "text-[#0F172A]"
                      : "text-white"
                  }`}
                >
                  {active.title}{" "}
                  <span
                    className={`block ${
                      isSplitMode
                        ? "text-sky-300 lg:text-[#2563EB]"
                        : isLightMode
                        ? "text-[#2563EB]"
                        : "text-sky-300"
                    }`}
                  >
                    {active.highlight}
                  </span>
                </h1>

                <p
                  className={`max-w-lg text-sm sm:text-base leading-relaxed ${
                    isSplitMode
                      ? "text-neutral-300 lg:text-neutral-600"
                      : isLightMode
                      ? "text-neutral-600"
                      : "text-neutral-300"
                  }`}
                >
                  {active.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary Blue CTA + WhatsApp Enquiry */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={active.href}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#2563EB]/25 hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <span>{active.ctaLabel}</span>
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
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-xs sm:text-sm font-bold transition-all active:scale-95 ${
                  isSplitMode
                    ? "border-white/25 bg-white/10 text-white hover:bg-white/15 lg:border-neutral-300 lg:bg-white lg:text-[#0F172A] lg:hover:border-[#2563EB] lg:hover:text-[#2563EB]"
                    : isLightMode
                    ? "border-neutral-300 bg-white text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB]"
                    : "border-white/20 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                <MessageCircle className="h-4 w-4 text-[#2563EB] shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>

            {/* Quick Category Pills */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 pt-1">
              {[
                { label: "Laptops", href: "/laptops", icon: Laptop },
                { label: "Desktops", href: "/desktops", icon: Cpu },
                { label: "Gaming PCs", href: "/gaming-pcs", icon: Gamepad2 },
                {
                  label: "Monitors",
                  href: "/products?category=Monitors",
                  icon: Monitor,
                },
              ].map((chip) => {
                const Icon = chip.icon;
                return (
                  <Link
                    key={chip.label}
                    href={chip.href}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                      isSplitMode
                        ? "border-white/15 bg-white/10 text-white hover:border-sky-300 lg:border-neutral-200 lg:bg-[#F8FAFC] lg:text-[#0F172A] lg:hover:border-[#2563EB] lg:hover:text-[#2563EB]"
                        : isLightMode
                        ? "border-neutral-200 bg-white text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB]"
                        : "border-white/15 bg-white/5 text-neutral-200 hover:border-sky-300 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>{chip.label}</span>
                  </Link>
                );
              })}
            </div>
          </RevealOnScroll>

          {/* Right Product Stage + Callout Annotations + Thumbnail Switcher */}
          <RevealOnScroll
            direction="right"
            distance={36}
            delayMs={80}
            once
            className="lg:col-span-6 relative z-10 space-y-3.5"
          >
            <div className="relative">
              <InteractiveCard className="rounded-3xl" maxTilt={3.5}>
                <Link
                  href={active.href}
                  className={`group relative block overflow-hidden rounded-3xl border shadow-2xl ${
                    isDarkMode
                      ? "border-white/15 bg-[#111827]"
                      : isLightMode
                      ? "border-neutral-200 bg-white"
                      : "border-white/20 bg-[#111827]"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={active.image}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.4, ease: SMOOTH_EASE }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={active.image}
                          alt={active.title}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <span aria-hidden="true" className="shine-sweep" />

                    {/* Top Hardware Callout Tags (Inspired by Screenshot 2 callout pointers) */}
                    <div className="hidden sm:flex absolute top-4 right-4 flex-col items-end gap-2 pointer-events-none z-10">
                      {active.callouts.map((c) => (
                        <div
                          key={c.label}
                          className="flex items-center gap-2 rounded-xl border border-white/20 bg-[#0F172A]/85 px-3 py-1.5 text-right text-white backdrop-blur-md shadow-lg"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">
                              {c.label}
                            </p>
                            <p className="text-[11px] font-medium text-white/90">
                              {c.value}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Stage Label */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1120]/90 via-[#0B1120]/45 to-transparent p-4 sm:p-5 flex items-end justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-md bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                          {active.thumbLabel}
                        </span>
                        <p className="mt-1 text-sm sm:text-base font-extrabold text-white">
                          {active.title}
                        </p>
                      </div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-md transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </InteractiveCard>
            </div>

            {/* Interactive Model / Category Thumbnail Switcher (Screenshot 2 bottom-right thumbnails) */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {HERO_SHOWCASES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Preview ${item.thumbLabel}`}
                    className={`group relative overflow-hidden rounded-xl border p-1.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#2563EB] bg-[#2563EB]/15 ring-2 ring-[#2563EB]/40"
                        : isLightMode
                        ? "border-neutral-200 bg-white hover:border-[#2563EB]/60"
                        : "border-white/15 bg-white/5 hover:border-white/35"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#F8FAFC]">
                      <Image
                        src={item.image}
                        alt={item.thumbLabel}
                        fill
                        sizes="120px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p
                      className={`mt-1.5 truncate text-[10px] sm:text-[11px] font-bold text-center ${
                        isSelected
                          ? isLightMode
                            ? "text-[#2563EB]"
                            : "text-white"
                          : isLightMode
                          ? "text-neutral-600"
                          : "text-neutral-300"
                      }`}
                    >
                      {item.thumbLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>

        {/* Bottom Frosted Glass 4-Item Trust Strip (Screenshot 1 Hero Footer Bar) */}
        <div
          className={`mt-7 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl border p-3 sm:p-4 backdrop-blur-md transition-colors ${
            isLightMode
              ? "border-neutral-200/90 bg-white/90 shadow-sm"
              : "border-white/15 bg-[#0F172A]/75 shadow-xl"
          }`}
        >
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-2.5 sm:gap-3 px-1.5 py-1"
              >
                <div
                  className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl ${
                    isLightMode
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "bg-white/10 text-sky-300"
                  }`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <p
                    className={`truncate text-xs sm:text-sm font-bold ${
                      isLightMode ? "text-[#0F172A]" : "text-white"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`truncate text-[11px] ${
                      isLightMode ? "text-neutral-500" : "text-neutral-400"
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
