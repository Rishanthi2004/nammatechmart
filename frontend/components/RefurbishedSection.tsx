"use client";

import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  BadgeCheck,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import {
  InteractiveCard,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

const HIGHLIGHTS = [
  {
    icon: CheckCircle2,
    title: "40-Point Tested",
    description: "Checked for battery, thermal & display health.",
  },
  {
    icon: Sparkles,
    title: "Clear Condition Grades",
    description: "Verified Refurbished & Second-hand units.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty Backed",
    description: "Up to 6 months hardware warranty included.",
  },
  {
    icon: BadgeCheck,
    title: "Smart Budget Value",
    description: "Enterprise Latitude, EliteBook & ThinkPad laptops.",
  },
];

export function RefurbishedSection() {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#1E293B] text-white shadow-xl">
            <div className="h-1.5 w-full bg-[#3B6486]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 p-5 sm:p-10 items-center">
              {/* Left Copy */}
              <RevealOnScroll
                direction="left"
                className="lg:col-span-7 space-y-4 sm:space-y-5"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[#3B6486]/15 border border-[#3B6486]/30 px-3 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-sky-300">
                  Refurbished &amp; Second-Hand
                </span>

                <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                  Tested Business Laptops.{" "}
                  <span className="text-sky-300">Ready to Work.</span>
                </h2>

                <StaggerGroup
                  staggerSec={0.07}
                  className="grid grid-cols-2 gap-2.5 sm:gap-3.5 pt-0.5"
                >
                  {HIGHLIGHTS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <StaggerItem
                        key={item.title}
                        direction={idx % 2 === 0 ? "left" : "right"}
                      >
                        <InteractiveCard className="rounded-xl h-full" maxTilt={3}>
                          <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3 sm:p-3.5 hover:border-[#3B6486]/60 transition-colors h-full">
                            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold text-white">
                              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-sky-300 shrink-0" />
                              <span className="leading-tight">{item.title}</span>
                            </div>
                            <p className="hidden sm:block mt-1 text-xs text-neutral-400">
                              {item.description}
                            </p>
                          </div>
                        </InteractiveCard>
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/laptops?condition=Refurbished"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[#3B6486] px-5 py-3 text-sm font-bold text-white hover:bg-[#2D4F6C] active:scale-95 transition-all"
                  >
                    <span>Refurbished Laptops</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/laptops?condition=Second-hand"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 active:scale-95 transition-all"
                  >
                    <span>Second-hand Laptops</span>
                  </Link>
                  <a
                    href={getGeneralWhatsAppHref(
                      "Hi NAMMA TECH MART, please share available refurbished and second-hand laptop options."
                    )}
                    onClick={() =>
                      recordWhatsAppClick({
                        category: "Refurbished Laptops",
                        source: "refurbished_section",
                      })
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:underline px-2 py-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </RevealOnScroll>

              {/* Right Interactive Showcase Image */}
              <RevealOnScroll
                direction="right"
                delayMs={90}
                className="lg:col-span-5"
              >
                <InteractiveCard className="rounded-2xl" maxTilt={4}>
                  <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#0F172A] shadow-2xl">
                    <div className="aspect-[16/10] w-full relative overflow-hidden">
                      <Image
                        src="/images/refurbished-laptops.jpg"
                        alt="Certified refurbished business laptops collection"
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span aria-hidden="true" className="shine-sweep" />
                    </div>
                  </div>
                </InteractiveCard>
              </RevealOnScroll>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
