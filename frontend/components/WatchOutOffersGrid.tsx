"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame } from "lucide-react";
import type { SpotlightOfferCard } from "@/lib/offers";
import {
  InteractiveCard,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";

interface WatchOutOffersGridProps {
  cards: SpotlightOfferCard[];
}

function getCardBackdrop(accent: SpotlightOfferCard["accentColor"]) {
  switch (accent) {
    case "blue":
      return "from-[#0e2d52] via-[#133b6c] to-[#1a1f2b]";
    case "emerald":
      return "from-[#14332b] via-[#1c4439] to-[#1c1f22]";
    case "amber":
      return "from-[#4a280c] via-[#312214] to-[#1c1c1c]";
    case "orange":
    default:
      return "from-[#1E3A8A] via-[#1E293B] to-[#0F172A]";
  }
}

export function WatchOutOffersGrid({ cards }: WatchOutOffersGridProps) {
  if (cards.length === 0) return null;

  return (
    <section className="rounded-2xl sm:rounded-3xl bg-[#0F172A] text-white p-4 sm:p-9 shadow-2xl border-2 border-[#3B6486]/40">
      <div className="flex items-end justify-between gap-3 mb-4 sm:mb-6">
        <RevealOnScroll direction="left">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6486] px-2.5 sm:px-3 py-0.5 text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-white">
              <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Spotlight Deals</span>
            </span>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-black uppercase tracking-tight text-white">
              Watch Out For This
            </h2>
          </div>
        </RevealOnScroll>
        <RevealOnScroll direction="right" delayMs={80}>
          <Link
            href="/offers"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#3B6486] hover:text-[#60A5FA] transition-colors shrink-0"
          >
            <span>All Offers</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </RevealOnScroll>
      </div>

      <StaggerGroup
        staggerSec={0.08}
        className="no-scrollbar flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 md:gap-5"
      >
        {cards.map((card, idx) => (
          <StaggerItem
            key={card.id}
            direction={idx % 2 === 0 ? "left" : "right"}
            className="w-[280px] shrink-0 snap-start md:w-auto"
          >
            <InteractiveCard className="rounded-2xl h-full" maxTilt={3.5}>
              <Link
                href={card.href}
                className={`group relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-r ${getCardBackdrop(
                  card.accentColor
                )} p-4 sm:p-5 h-full flex items-center justify-between gap-3 sm:gap-4 transition-all duration-300 hover:border-[#3B6486] hover:shadow-[0_16px_36px_rgba(59,100,134,0.28)]`}
              >
                <span aria-hidden="true" className="shine-sweep" />
                <div className="flex-1 space-y-2 z-10">
                  <span className="inline-block rounded-md bg-[#3B6486] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                    {card.badge}
                  </span>

                  <h3 className="text-sm sm:text-xl font-black text-white leading-snug group-hover:text-sky-300 transition-colors">
                    {card.title}
                  </h3>

                  <div className="pt-0.5">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-[11px] sm:text-xs font-extrabold text-[#1E293B] group-hover:bg-[#3B6486] group-hover:text-white transition-colors">
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>

                <div className="relative h-20 w-24 sm:h-28 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#F8FAFC] border border-white/20 shadow-lg">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="140px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                </div>
              </Link>
            </InteractiveCard>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
