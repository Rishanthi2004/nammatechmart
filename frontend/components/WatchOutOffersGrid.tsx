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
    <section className="rounded-2xl sm:rounded-3xl bg-[#EAF3FC] p-5 sm:p-9 border border-[#D9E1EA]">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5 sm:mb-7">
        <RevealOnScroll direction="left">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3478C8] px-3 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white">
              <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Special Offers</span>
            </span>
            <h2 className="mt-2 text-xl sm:text-3xl font-extrabold tracking-tight text-[#24364B]">
              Featured Deals
            </h2>
          </div>
        </RevealOnScroll>
        <RevealOnScroll direction="right" delayMs={80}>
          <Link
            href="/offers"
            className="group inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#D9E1EA] px-4 py-2 text-xs sm:text-sm font-bold text-[#3478C8] hover:bg-[#3478C8] hover:text-white hover:border-[#3478C8] transition-colors shrink-0"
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
                className="group relative overflow-hidden rounded-2xl border border-[#D9E1EA] bg-white p-4 sm:p-5 h-full flex items-center justify-between gap-4 shadow-sm transition-all duration-300 hover:border-[#3478C8]/70 hover:shadow-[0_14px_30px_rgba(36,54,75,0.08)]"
              >
                <div className="flex-1 space-y-2 z-10">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-block rounded-md bg-[#3478C8] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {card.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#EAF3FC] px-2 py-0.5 text-[10px] font-semibold text-[#24364B]">
                      <Clock className="h-2.5 w-2.5 text-[#3478C8]" />
                      <span>Limited Time Offer</span>
                    </span>
                  </div>

                  <h3 className="text-base sm:text-xl font-extrabold text-[#24364B] leading-snug group-hover:text-[#3478C8] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-medium text-[#3478C8]">
                    {card.subtitle}
                  </p>

                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAF3FC] px-3 py-1.5 text-xs font-bold text-[#3478C8] group-hover:bg-[#3478C8] group-hover:text-white transition-colors">
                      <span>Shop Offer</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>

                <div className="relative h-24 w-24 sm:h-28 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#F5F7FA] border border-[#D9E1EA]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="140px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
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
