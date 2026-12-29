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
    border: "border-[#A7F3D0] hover:border-[#059669]",
    topBar: "bg-[#10B981]",
    stage: "bg-[#E7F7F0]/70",
    titleHover: "group-hover:text-[#059669]",
    arrowPill: "bg-[#E7F7F0] text-[#059669] group-hover:bg-[#059669] group-hover:text-white",
  },
  {
    border: "border-[#DDD6FE] hover:border-[#7C3AED]",
    topBar: "bg-[#8B5CF6]",
    stage: "bg-[#F2EAFE]/70",
    titleHover: "group-hover:text-[#7C3AED]",
    arrowPill: "bg-[#F2EAFE] text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white",
  },
  {
    border: "border-[#C6DAFC] hover:border-[#3478DB]",
    topBar: "bg-[#3478DB]",
    stage: "bg-[#E8F1FF]/70",
    titleHover: "group-hover:text-[#3478DB]",
    arrowPill: "bg-[#E8F1FF] text-[#3478DB] group-hover:bg-[#3478DB] group-hover:text-white",
  },
] as const;

export function CategoryCard({ category, colorIndex = 0 }: CategoryCardProps) {
  const accent = CATEGORY_ACCENTS[colorIndex % CATEGORY_ACCENTS.length];

  return (
    <InteractiveCard className="rounded-2xl">
      <Link
        href={category.href}
        className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:shadow-[0_18px_36px_rgba(30,41,59,0.09)] ${accent.border}`}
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
            className={`text-xs sm:text-base font-bold text-[#1E293B] transition-colors truncate ${accent.titleHover}`}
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
