"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CategoryInfo } from "@/lib/types";
import { InteractiveCard } from "./MotionPrimitives";

interface CategoryCardProps {
  category: CategoryInfo;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <InteractiveCard className="h-full rounded-2xl" maxTilt={4}>
      <Link
        href={category.href}
        className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/90 bg-[#F4F5F7] p-3.5 sm:p-5 text-center transition-all duration-300 hover:bg-white hover:border-[#F29935]/60 hover:shadow-[0_18px_38px_rgba(22, 24, 27,0.09)]"
      >
        {/* Clean Centered Studio Image Stage (matching Image 2 Catalogue Grid) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white border border-neutral-100 shadow-[0_2px_10px_rgba(20, 22, 25,0.03)]">
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
          />
          <span aria-hidden="true" className="shine-sweep" />
          <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#141619] shadow-sm opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:bg-[#F29935] group-hover:text-white transition-all duration-300">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Centered Label */}
        <div className="pt-3 sm:pt-4 space-y-1">
          <h3 className="text-xs sm:text-base font-extrabold tracking-tight text-[#141619] group-hover:text-[#F29935] transition-colors truncate">
            {category.name}
          </h3>
          <p className="hidden sm:block text-[11px] font-medium text-neutral-500 line-clamp-1">
            {category.shortDescription}
          </p>
        </div>
      </Link>
    </InteractiveCard>
  );
}
