"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CategoryInfo } from "@/lib/types";
import { InteractiveCard } from "./MotionPrimitives";

interface CategoryCardProps {
  category: CategoryInfo;
  colorIndex?: number;
}

const CATEGORY_ACCENTS = [
  {
    cardBg: "bg-[#8FAE91]/18",
    border: "border-[#8FAE91]/60 hover:border-[#8FAE91]",
    topBar: "bg-[#8FAE91]",
    stage: "bg-[#8FAE91]/15",
    titleHover: "group-hover:text-[#343D35]",
    arrowPill: "bg-white text-[#343D35] border border-[#8FAE91]/50 group-hover:bg-[#C87955] group-hover:border-[#C87955] group-hover:text-white",
  },
  {
    cardBg: "bg-[#F7F4EA]",
    border: "border-[#E8DFD0] hover:border-[#8FAE91]",
    topBar: "bg-[#C87955]",
    stage: "bg-[#F7F4EA]",
    titleHover: "group-hover:text-[#C87955]",
    arrowPill: "bg-white text-[#343D35] border border-[#E8DFD0] group-hover:bg-[#8FAE91] group-hover:border-[#8FAE91] group-hover:text-white",
  },
  {
    cardBg: "bg-[#E8DFD0]/70",
    border: "border-[#D8CBB8] hover:border-[#8FAE91]",
    topBar: "bg-[#343D35]",
    stage: "bg-[#E8DFD0]/60",
    titleHover: "group-hover:text-[#773F4A]",
    arrowPill: "bg-white text-[#343D35] border border-[#D8CBB8] group-hover:bg-[#C87955] group-hover:border-[#C87955] group-hover:text-white",
  },
] as const;

export function CategoryCard({ category, colorIndex = 0 }: CategoryCardProps) {
  const accent = CATEGORY_ACCENTS[colorIndex % CATEGORY_ACCENTS.length];

  return (
    <InteractiveCard className="rounded-2xl">
      <Link
        href={category.href}
        className={`group relative flex flex-col overflow-hidden rounded-2xl border ${accent.cardBg} transition-all duration-300 hover:shadow-[0_18px_36px_rgba(52,61,53,0.1)] ${accent.border}`}
      >
        <div className={`h-1 w-full ${accent.topBar}`} />
        <div
          className={`relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden ${accent.stage}`}
        >
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex items-center justify-between gap-2 p-3 sm:px-5 sm:py-4">
          <h3
            className={`text-xs sm:text-base font-bold text-[#343D35] transition-colors truncate ${accent.titleHover}`}
          >
            {category.name}
          </h3>
          <span
            className={`inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${accent.arrowPill}`}
          >
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </InteractiveCard>
  );
}
