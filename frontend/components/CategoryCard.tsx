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
        className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-[#F8FAFC] transition-all duration-300 hover:border-[#2563EB]/60 hover:bg-white hover:shadow-[0_20px_40px_rgba(15,23,42,0.1)]"
      >
        <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-white">
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          />
          <span aria-hidden="true" className="shine-sweep" />
        </div>
        <div className="flex items-center justify-between gap-2 p-3 sm:px-5 sm:py-4">
          <h3 className="text-xs sm:text-sm font-extrabold text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
            {category.name}
          </h3>
          <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#2563EB] border border-neutral-200 group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white group-hover:scale-110 transition-all duration-300">
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </InteractiveCard>
  );
}
