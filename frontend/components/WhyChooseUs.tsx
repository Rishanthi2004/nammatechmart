"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Layers,
  FileCheck2,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { RevealOnScroll, SMOOTH_EASE } from "./MotionPrimitives";

const FEATURES = [
  {
    id: "quality",
    number: "01",
    icon: ShieldCheck,
    title: "Quality Checked",
    fullTitle: "Quality Checked Products",
    description:
      "Every laptop, desktop, and component undergoes 40-point technician inspection before listing.",
    bgImage: "/images/prod-dell-latitude.jpg",
    cardTheme: "from-[#E4E4E7] to-[#D4D4D8] text-[#141619]",
    labelClass: "text-[#141619]",
  },
  {
    id: "options",
    number: "02",
    icon: Layers,
    title: "New & Used",
    fullTitle: "New & Refurbished Options",
    description:
      "Factory-new, certified Grade-A refurbished & inspected second-hand hardware for every budget.",
    bgImage: "/images/refurbished-laptops.jpg",
    cardTheme: "from-[#F4F5F7] to-[#E4E4E7] text-[#141619]",
    labelClass: "text-[#141619]",
  },
  {
    id: "transparent",
    number: "03",
    icon: FileCheck2,
    title: "Clear Specs",
    fullTitle: "Transparent Product Info",
    description:
      "Exact processor generation, RAM, SSD health, condition grade & store warranty listed upfront.",
    bgImage: "/images/prod-monitor.jpg",
    cardTheme: "from-[#5E7387] via-[#495C6F] to-[#1D2025] text-white",
    labelClass: "text-white",
  },
  {
    id: "whatsapp",
    number: "04",
    icon: MessageCircle,
    title: "Direct Support",
    fullTitle: "Direct WhatsApp Support",
    description:
      "Fast answers, live unit photos, and custom upgrade guidance straight from our store specialists.",
    bgImage: "/images/prod-keyboard-mouse.jpg",
    cardTheme: "from-[#141619] to-[#101214] text-white",
    labelClass: "text-white",
  },
];

export function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = FEATURES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? FEATURES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= FEATURES.length - 1 ? 0 : prev + 1));
  };

  // Three visible fanned cards matching the uploaded reference stack (-7deg, -1deg, +7deg)
  const visibleIndices = [
    activeIndex,
    (activeIndex + 1) % FEATURES.length,
    (activeIndex + 2) % FEATURES.length,
  ];

  const fanLayouts = [
    { rotate: -7, x: 0, y: 14, z: 30, scale: 1 },
    { rotate: -1, x: 86, y: 4, z: 20, scale: 0.96 },
    { rotate: 7, x: 172, y: 12, z: 10, scale: 0.94 },
  ];

  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up">
          <div className="relative overflow-hidden rounded-3xl border border-neutral-200/80 bg-[#F4F5F7] px-6 py-8 sm:px-12 sm:py-12 shadow-[0_20px_50px_rgba(22, 24, 27,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
              {/* Left Editorial Typography + Prev/Next Controls (matching "Для дела. Для жизни.") */}
              <RevealOnScroll
                direction="left"
                className="lg:col-span-5 space-y-5 z-10"
              >
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#D99B38]">
                  Why Choose Us
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black leading-[1.08] tracking-tight">
                  <span className="block text-[#141619]">Built for Work.</span>
                  <span className="block text-neutral-400">
                    Tested for Life.
                  </span>
                </h2>

                <div className="min-h-[68px] space-y-1">
                  <p className="text-sm sm:text-base font-extrabold text-[#141619] flex items-center gap-2">
                    <span className="font-mono text-xs text-[#D99B38]">
                      #{active.number}
                    </span>
                    <span>{active.fullTitle}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-md">
                    {active.description}
                  </p>
                </div>

                {/* Circular Prev/Next Buttons matching reference bottom-left */}
                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous advantage"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141619] border border-neutral-200 shadow-xs hover:border-[#D99B38] hover:text-[#D99B38] active:scale-95 transition-all cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next advantage"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#141619] text-white shadow-md hover:bg-[#D99B38] active:scale-95 transition-all cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </RevealOnScroll>

              {/* Right Fanned Overlapping Tilted Card Stack */}
              <RevealOnScroll
                direction="right"
                delayMs={80}
                className="lg:col-span-7 flex justify-center lg:justify-end"
              >
                {/* Desktop / Tablet Fanned Stack */}
                <div className="hidden sm:block relative h-[280px] md:h-[310px] w-[420px] md:w-[460px] select-none">
                  {visibleIndices.map((featureIdx, stackPos) => {
                    const card = FEATURES[featureIdx];
                    const Icon = card.icon;
                    const pos = fanLayouts[stackPos];

                    return (
                      <motion.button
                        key={card.id}
                        type="button"
                        onClick={() => setActiveIndex(featureIdx)}
                        initial={false}
                        animate={{
                          rotate: pos.rotate,
                          x: pos.x,
                          y: pos.y,
                          scale: pos.scale,
                          zIndex: pos.z,
                        }}
                        whileHover={{
                          y: pos.y - 10,
                          scale: pos.scale + 0.03,
                          transition: { duration: 0.25, ease: SMOOTH_EASE },
                        }}
                        transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                        style={{ zIndex: pos.z }}
                        className={`group absolute left-0 top-2 w-[210px] md:w-[228px] h-[255px] md:h-[278px] overflow-hidden rounded-3xl bg-gradient-to-br ${card.cardTheme} border border-white/60 shadow-[0_20px_42px_rgba(20, 22, 25,0.18)] text-left cursor-pointer`}
                      >
                        <Image
                          src={card.bgImage}
                          alt={card.fullTitle}
                          fill
                          sizes="240px"
                          className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-108"
                        />
                        <div
                          aria-hidden="true"
                          className={`absolute inset-0 bg-gradient-to-t ${
                            card.labelClass === "text-white"
                              ? "from-[#101214]/90 via-[#141619]/25 to-transparent"
                              : "from-white/95 via-white/25 to-transparent"
                          }`}
                        />
                        <span aria-hidden="true" className="shine-sweep" />

                        <div className="relative z-10 h-full flex flex-col justify-between p-4">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/90 text-[#D99B38] shadow-xs">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <p
                              className={`text-[10px] font-bold uppercase tracking-widest opacity-75 ${card.labelClass}`}
                            >
                              #{card.number}
                            </p>
                            <p
                              className={`text-sm md:text-base font-extrabold leading-tight ${card.labelClass}`}
                            >
                              {card.title}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Mobile Clean Compact Fanned Grid */}
                <div className="grid grid-cols-2 gap-3 w-full sm:hidden">
                  {FEATURES.map((card, idx) => {
                    const Icon = card.icon;
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`relative overflow-hidden rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                          isCurrent
                            ? "border-[#D99B38] bg-white shadow-md ring-2 ring-[#D99B38]/20"
                            : "border-neutral-200 bg-white/80"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-[10px] font-black text-[#D99B38]">
                            #{card.number}
                          </span>
                          <Icon className="h-4 w-4 text-[#D99B38]" />
                        </div>
                        <p className="text-xs font-extrabold text-[#141619] leading-snug">
                          {card.title}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </RevealOnScroll>
            </div>

            {/* Bottom 4-Pillar Quick Selector Strip so all 4 benefits are always readable */}
            <div className="mt-7 pt-5 border-t border-neutral-200/80 hidden sm:grid grid-cols-4 gap-3">
              {FEATURES.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-white border border-[#D99B38]/50 shadow-sm text-[#141619]"
                        : "hover:bg-white/60 text-neutral-600"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isSelected
                          ? "bg-[#D99B38] text-white"
                          : "bg-white text-[#D99B38] border border-neutral-200"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold leading-tight">
                      {item.fullTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
