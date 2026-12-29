"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Tag, Clock } from "lucide-react";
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

const CARD_ACCENTS: Record<
  SpotlightOfferCard["accentColor"],
  {
    topStripe: string;
    cardBorder: string;
    badge: string;
    tagPill: string;
    subtitle: string;
    ctaBg: string;
    imgFrame: string;
  }
> = {
  orange: {
    topStripe: "bg-gradient-to-r from-[#F29935] to-[#EA580C]",
    cardBorder: "border-[#FED7AA] hover:border-[#EA580C]",
    badge: "bg-[#EA580C] text-white",
    tagPill: "bg-[#FFF0E5] text-[#C2410C]",
    subtitle: "text-[#C2410C]",
    ctaBg: "bg-[#FFF0E5] text-[#C2410C] group-hover:bg-[#EA580C] group-hover:text-white",
    imgFrame: "bg-[#FFF0E5] border-[#FED7AA]",
  },
  blue: {
    topStripe: "bg-gradient-to-r from-[#3478DB] to-[#60A5FA]",
    cardBorder: "border-[#C6DAFC] hover:border-[#3478DB]",
    badge: "bg-[#3478DB] text-white",
    tagPill: "bg-[#E8F1FF] text-[#1D4ED8]",
    subtitle: "text-[#3478DB]",
    ctaBg: "bg-[#E8F1FF] text-[#3478DB] group-hover:bg-[#3478DB] group-hover:text-white",
    imgFrame: "bg-[#E8F1FF] border-[#C6DAFC]",
  },
  emerald: {
    topStripe: "bg-gradient-to-r from-[#059669] to-[#34D399]",
    cardBorder: "border-[#A7F3D0] hover:border-[#059669]",
    badge: "bg-[#059669] text-white",
    tagPill: "bg-[#E7F7F0] text-[#047857]",
    subtitle: "text-[#059669]",
    ctaBg: "bg-[#E7F7F0] text-[#047857] group-hover:bg-[#059669] group-hover:text-white",
    imgFrame: "bg-[#E7F7F0] border-[#A7F3D0]",
  },
  amber: {
    topStripe: "bg-gradient-to-r from-[#D97706] to-[#FBBF24]",
    cardBorder: "border-[#FDE68A] hover:border-[#D97706]",
    badge: "bg-[#D97706] text-white",
    tagPill: "bg-[#FFF4D9] text-[#92400E]",
    subtitle: "text-[#B45309]",
    ctaBg: "bg-[#FFF4D9] text-[#92400E] group-hover:bg-[#D97706] group-hover:text-white",
    imgFrame: "bg-[#FFF4D9] border-[#FDE68A]",
  },
  purple: {
    topStripe: "bg-gradient-to-r from-[#7C3AED] to-[#A78BFA]",
    cardBorder: "border-[#DDD6FE] hover:border-[#7C3AED]",
    badge: "bg-[#7C3AED] text-white",
    tagPill: "bg-[#F2EAFE] text-[#6D28D9]",
    subtitle: "text-[#6D28D9]",
    ctaBg: "bg-[#F2EAFE] text-[#6D28D9] group-hover:bg-[#7C3AED] group-hover:text-white",
    imgFrame: "bg-[#F2EAFE] border-[#DDD6FE]",
  },
  pink: {
    topStripe: "bg-gradient-to-r from-[#E11D48] to-[#FB7185]",
    cardBorder: "border-[#FECDD3] hover:border-[#E11D48]",
    badge: "bg-[#E11D48] text-white",
    tagPill: "bg-[#FFE8ED] text-[#BE123C]",
    subtitle: "text-[#BE123C]",
    ctaBg: "bg-[#FFE8ED] text-[#BE123C] group-hover:bg-[#E11D48] group-hover:text-white",
    imgFrame: "bg-[#FFE8ED] border-[#FECDD3]",
  },
};

const FALLBACK_CYCLE: SpotlightOfferCard["accentColor"][] = [
  "blue",
  "orange",
  "purple",
  "emerald",
  "pink",
  "amber",
];

export function WatchOutOffersGrid({ cards }: WatchOutOffersGridProps) {
  if (cards.length === 0) return null;

  return (
    <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FFF0E5] via-[#FFF6EE] to-[#FFE8D6] p-5 sm:p-9 border border-[#FED7AA]">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5 sm:mb-7">
        <RevealOnScroll direction="left">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3478DB] px-3 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white shadow-xs">
              <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Special Offers</span>
            </span>
            <h2 className="mt-2 text-xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
              Featured Deals
            </h2>
          </div>
        </RevealOnScroll>
        <RevealOnScroll direction="right" delayMs={80}>
          <Link
            href="/offers"
            className="group inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#FDBA74] px-4 py-2 text-xs sm:text-sm font-bold text-[#C2410C] shadow-xs hover:bg-[#3478DB] hover:text-white hover:border-[#3478DB] transition-colors shrink-0"
          >
            <span>View Offers</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </RevealOnScroll>
      </div>

      <StaggerGroup
        staggerSec={0.08}
        className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 md:gap-5"
      >
        {cards.map((card, idx) => {
          const accentKey =
            CARD_ACCENTS[card.accentColor]
              ? card.accentColor
              : FALLBACK_CYCLE[idx % FALLBACK_CYCLE.length];
          const accent =
            CARD_ACCENTS[accentKey] ??
            CARD_ACCENTS[FALLBACK_CYCLE[idx % FALLBACK_CYCLE.length]];

          return (
            <StaggerItem
              key={card.id}
              direction={idx % 2 === 0 ? "left" : "right"}
              className="w-[290px] shrink-0 snap-start md:w-auto"
            >
              <InteractiveCard className="rounded-2xl h-full">
                <Link
                  href={card.href}
                  className={`group relative overflow-hidden rounded-2xl border bg-white p-4 sm:p-5 h-full flex items-center justify-between gap-4 shadow-sm transition-all duration-300 hover:shadow-[0_16px_32px_rgba(30,41,59,0.09)] ${accent.cardBorder}`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute top-0 inset-x-0 h-1 ${accent.topStripe}`}
                  />

                  <div className="flex-1 space-y-2 z-10 pt-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-block rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${accent.badge}`}
                      >
                        {card.badge}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold ${accent.tagPill}`}
                      >
                        <Clock className="h-2.5 w-2.5" />
                        <span>Limited Time Offer</span>
                      </span>
                    </div>

                    <h3 className="text-base sm:text-xl font-extrabold text-[#1E293B] leading-snug group-hover:text-[#3478DB] transition-colors">
                      {card.title}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm font-semibold ${accent.subtitle}`}
                    >
                      {card.subtitle}
                    </p>

                    <div className="pt-1">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${accent.ctaBg}`}
                      >
                        <span>Shop Offer</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>

                  <div
                    className={`relative h-24 w-24 sm:h-28 sm:w-32 shrink-0 overflow-hidden rounded-xl border p-1 ${accent.imgFrame}`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-lg bg-white">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        sizes="140px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>
                </Link>
              </InteractiveCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
