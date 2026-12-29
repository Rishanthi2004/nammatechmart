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
import { InteractiveCard, RevealOnScroll } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

const HIGHLIGHTS = [
  {
    icon: CheckCircle2,
    title: "Checked by Experts",
  },
  {
    icon: Sparkles,
    title: "Clean Condition",
  },
  {
    icon: ShieldCheck,
    title: "With Warranty",
  },
  {
    icon: BadgeCheck,
    title: "Budget Friendly",
  },
];

export function RefurbishedSection() {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  return (
    <section className="overflow-x-clip py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#F7F4EA] via-white to-[#E8DFD0]/75 border border-[#E8DFD0] text-[#343D35] shadow-sm">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#8FAE91] via-[#C87955] to-[#773F4A]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-10 items-center">
            {/* Left Copy */}
            <RevealOnScroll
              direction="left"
              className="lg:col-span-7 space-y-4 sm:space-y-5"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#8FAE91]/60 px-3 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#343D35]">
                Refurbished &amp; Second-Hand
              </span>

              <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-[#343D35]">
                Tested Business Laptops.{" "}
                <span className="text-[#C87955]">Great Prices.</span>
              </h2>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 pt-0.5">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <InteractiveCard key={item.title} className="rounded-xl">
                      <div className="group flex items-center gap-2 rounded-xl border border-[#E8DFD0] bg-white p-3 sm:p-3.5 shadow-xs hover:border-[#8FAE91] transition-colors h-full">
                        <Icon className="h-4 w-4 text-[#8FAE91] shrink-0 transition-transform duration-300 group-hover:scale-110" />
                        <span className="text-xs sm:text-sm font-bold text-[#343D35] leading-tight">
                          {item.title}
                        </span>
                      </div>
                    </InteractiveCard>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/laptops?condition=Refurbished"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#C87955] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#B36744] transition-all"
                >
                  <span>View Laptops</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/laptops?condition=Second-hand"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#8FAE91] bg-[#8FAE91]/20 px-5 py-3 text-sm font-bold text-[#343D35] hover:bg-[#8FAE91] hover:text-white transition-all"
                >
                  <span>Used Laptops</span>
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
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#773F4A] hover:underline px-2 py-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Get a Quote</span>
                </a>
              </div>
            </RevealOnScroll>

            {/* Right Showcase Image */}
            <RevealOnScroll
              direction="right"
              delayMs={100}
              className="lg:col-span-5"
            >
              <InteractiveCard className="rounded-2xl">
                <div className="group relative overflow-hidden rounded-2xl border border-[#E8DFD0] bg-white p-2 shadow-md">
                  <div className="aspect-[16/10] w-full relative overflow-hidden rounded-xl bg-[#F7F4EA]">
                    <Image
                      src="/images/refurbished-laptops.jpg"
                      alt="Certified refurbished business laptops collection"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </InteractiveCard>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
