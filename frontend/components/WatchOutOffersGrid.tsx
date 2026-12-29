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
    <section className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FFF6EB] via-[#FFF9F2] to-[#FFF2E0] p-5 sm:p-9 border border-[#F5DFC6]">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5 sm:mb-7">
        <RevealOnScroll direction="left">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5820D] px-3 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white">
              <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Special Offers</span>
            </span>
            <h2 className="mt-2 text-xl sm:text-3xl font-extrabold tracking-tight text-[#1E242B]">
              Featured Deals
            </h2>
          </div>
        </RevealOnScroll>
        <RevealOnScroll direction="right" delayMs={80}>
          <Link
            href="/offers"
            className="group inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#F5DFC6] px-4 py-2 text-xs sm:text-sm font-bold text-[#D96E05] hover:bg-[#F5820D] hover:text-white hover:border-[#F5820D] transition-colors shrink-0"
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
                className="group relative overflow-hidden rounded-2xl border border-[#F3DEC4] bg-white p-4 sm:p-5 h-full flex items-center justify-between gap-4 shadow-sm transition-all duration-300 hover:border-[#F5820D]/80 hover:shadow-[0_14px_30px_rgba(30,36,43,0.08)]"
              >
                <div className="flex-1 space-y-2 z-10">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-block rounded-md bg-[#F5820D] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {card.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF6EB] px-2 py-0.5 text-[10px] font-semibold text-[#1E242B]">
                      <Clock className="h-2.5 w-2.5 text-[#F5820D]" />
                      <span>Limited Time Offer</span>
                    </span>
                  </div>

                  <h3 className="text-base sm:text-xl font-extrabold text-[#1E242B] leading-snug group-hover:text-[#D96E05] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-medium text-[#D96E05]">
                    {card.subtitle}
                  </p>

                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFF6EB] px-3 py-1.5 text-xs font-bold text-[#D96E05] group-hover:bg-[#F5820D] group-hover:text-white transition-colors">
                      <span>Shop Offer</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>

                <div className="relative h-24 w-24 sm:h-28 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]">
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
