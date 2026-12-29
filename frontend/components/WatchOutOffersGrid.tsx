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

export function WatchOutOffersGrid({ cards }: WatchOutOffersGridProps) {
  if (cards.length === 0) return null;

  return (
    <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#C87955] p-5 sm:p-9 border border-[#B36744]">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5 sm:mb-7">
        <RevealOnScroll direction="left">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#773F4A] px-3.5 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white shadow-xs">
              <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Special Offers</span>
            </span>
            <h2 className="mt-2 text-xl sm:text-3xl font-extrabold tracking-tight text-white">
              Featured Deals
            </h2>
          </div>
        </RevealOnScroll>
        <RevealOnScroll direction="right" delayMs={80}>
          <Link
            href="/offers"
            className="group inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#773F4A] shadow-xs hover:bg-[#F7F4EA] transition-colors shrink-0"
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
        {cards.map((card, idx) => (
          <StaggerItem
            key={card.id}
            direction={idx % 2 === 0 ? "left" : "right"}
            className="w-[290px] shrink-0 snap-start md:w-auto"
          >
            <InteractiveCard className="rounded-2xl h-full">
              <Link
                href={card.href}
                className="group relative overflow-hidden rounded-2xl border border-[#E8DFD0] bg-white p-4 sm:p-5 h-full flex items-center justify-between gap-4 shadow-sm transition-all duration-300 hover:border-[#773F4A] hover:shadow-[0_16px_32px_rgba(52,61,53,0.12)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#773F4A] via-[#C87955] to-[#8FAE91]"
                />

                <div className="flex-1 space-y-2 z-10 pt-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-block rounded-md bg-[#773F4A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {card.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F7F4EA] border border-[#E8DFD0] px-2 py-0.5 text-[10px] font-semibold text-[#343D35]">
                      <Clock className="h-2.5 w-2.5 text-[#773F4A]" />
                      <span>Limited Time Offer</span>
                    </span>
                  </div>

                  <h3 className="text-base sm:text-xl font-extrabold text-[#343D35] leading-snug group-hover:text-[#773F4A] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-semibold text-[#773F4A]">
                    {card.subtitle}
                  </p>

                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C87955] px-3 py-1.5 text-xs font-bold text-white group-hover:bg-[#B36744] transition-colors">
                      <span>Shop Offer</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>

                <div className="relative h-24 w-24 sm:h-28 sm:w-32 shrink-0 overflow-hidden rounded-xl border border-[#E8DFD0] bg-[#F7F4EA] p-1">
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
        ))}
      </StaggerGroup>
    </section>
  );
}
