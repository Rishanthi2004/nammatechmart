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
    description: "Battery, thermal & display health verified.",
  },
  {
    icon: Sparkles,
    title: "Clear Grades",
    description: "Certified Refurbished & Second-hand units.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty Backed",
    description: "Up to 6 months hardware warranty.",
  },
  {
    icon: BadgeCheck,
    title: "Enterprise Lines",
    description: "Dell Latitude, HP EliteBook & ThinkPad.",
  },
];

export function RefurbishedSection() {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#1E293B] to-[#0B1120] text-white shadow-2xl border border-white/10">
            {/* Subtle Ambient Spotlight Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#2563EB]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 p-6 sm:p-10 lg:p-12 items-center">
              {/* Left Copy */}
              <RevealOnScroll
                direction="left"
                className="lg:col-span-7 space-y-5"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-300 backdrop-blur-sm">
                  Certified Refurbished Spotlight
                </span>

                <div className="space-y-2.5">
                  <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.08]">
                    Business-Grade Laptops.{" "}
                    <span className="text-sky-300">Ready to Work.</span>
                  </h2>
                  <p className="max-w-xl text-xs sm:text-base text-neutral-300 leading-relaxed">
                    Explore enterprise ThinkPad, Latitude &amp; EliteBook systems
                    inspected for daily performance with clean condition grading.
                  </p>
                </div>

                <StaggerGroup
                  staggerSec={0.07}
                  className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1"
                >
                  {HIGHLIGHTS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <StaggerItem
                        key={item.title}
                        direction={idx % 2 === 0 ? "left" : "right"}
                      >
                        <InteractiveCard className="rounded-xl h-full" maxTilt={3}>
                          <div className="rounded-xl border border-white/10 bg-white/[0.06] backdrop-blur-sm p-3 sm:p-3.5 hover:border-sky-400/50 transition-colors h-full">
                            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                              <Icon className="h-4 w-4 text-sky-300 shrink-0" />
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
                    className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#0F172A] shadow-lg hover:bg-sky-50 active:scale-95 transition-all"
                  >
                    <span>Explore Refurbished</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/laptops?condition=Second-hand"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-white/10 active:scale-95 transition-all"
                  >
                    <span>Second-hand Units</span>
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
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-300 hover:underline px-2 py-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </RevealOnScroll>

              {/* Right Showcase Stage */}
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
