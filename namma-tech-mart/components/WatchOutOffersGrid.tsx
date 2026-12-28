"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame } from "lucide-react";
import type { SpotlightOfferCard } from "@/lib/offers";
import { InteractiveCard, RevealOnScroll } from "./MotionPrimitives";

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
      return "from-[#3a2512] via-[#272727] to-[#1a1a1a]";
  }
}

export function WatchOutOffersGrid({ cards }: WatchOutOffersGridProps) {
  if (cards.length === 0) return null;

  return (
    <RevealOnScroll>
      <section className="rounded-2xl sm:rounded-3xl bg-[#191919] text-white p-4 sm:p-9 shadow-2xl border-2 border-[#F29935]/40">
        <div className="flex items-end justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F29935] px-2.5 sm:px-3 py-0.5 text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-white">
              <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Spotlight Deals</span>
            </span>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-black uppercase tracking-tight text-white">
              Watch Out For This
            </h2>
          </div>
          <Link
            href="/offers"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#F29935] hover:text-[#ffad4d] transition-colors shrink-0"
          >
            <span>All Offers</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="no-scrollbar flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 md:gap-5">
          {cards.map((card, idx) => (
            <RevealOnScroll
              key={card.id}
              delayMs={(idx % 2) * 35}
              className="w-[280px] shrink-0 snap-start md:w-auto"
            >
              <InteractiveCard className="rounded-2xl h-full" maxTilt={3.5}>
                <Link
                  href={card.href}
                  className={`group relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-r ${getCardBackdrop(
                    card.accentColor
                  )} p-4 sm:p-5 h-full flex items-center justify-between gap-3 sm:gap-4 transition-all duration-300 hover:border-[#F29935] hover:shadow-[0_14px_32px_rgba(242,153,53,0.22)]`}
                >
                  <div className="flex-1 space-y-2 z-10">
                    <span className="inline-block rounded-md bg-[#F29935] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                      {card.badge}
                    </span>

                    <h3 className="text-sm sm:text-xl font-black text-white leading-snug group-hover:text-amber-300 transition-colors">
                      {card.title}
                    </h3>

                    <div className="pt-0.5">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-[11px] sm:text-xs font-extrabold text-[#252525] group-hover:bg-[#F29935] group-hover:text-white transition-colors">
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>

                  <div className="relative h-20 w-24 sm:h-28 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#F8F8F8] border border-white/20 shadow-lg">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="140px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </Link>
              </InteractiveCard>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </RevealOnScroll>
  );
}
