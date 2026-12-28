"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CategoryInfo } from "@/lib/types";
import { InteractiveCard } from "./MotionPrimitives";

interface CategoryCardProps {
  category: CategoryInfo;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <InteractiveCard className="rounded-2xl" maxTilt={4.5}>
      <Link
        href={category.href}
        className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white transition-all duration-300 hover:border-[#F29935]/70 hover:shadow-[0_18px_36px_rgba(37,37,37,0.1)]"
      >
        <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-[#F8F8F8]">
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
        </div>
        <div className="flex items-center justify-between gap-2 p-3 sm:px-5 sm:py-4">
          <h3 className="text-xs sm:text-base font-bold text-[#252525] group-hover:text-[#F29935] transition-colors truncate">
            {category.name}
          </h3>
          <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-[#F8F8F8] text-[#F29935] group-hover:bg-[#F29935] group-hover:text-white transition-all duration-300">
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </InteractiveCard>
  );
}
