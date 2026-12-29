"use client";

import { SearchX } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { StaggerGroup, StaggerItem } from "./MotionPrimitives";

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  onResetFilters?: () => void;
  columns?: 3 | 4;
  mobileHorizontal?: boolean;
}

export function ProductGrid({
  products,
  isLoading = false,
  onResetFilters,
  columns = 4,
  mobileHorizontal = false,
}: ProductGridProps) {
  const desktopGridClass =
    columns === 3
      ? "sm:grid sm:grid-cols-2 xl:grid-cols-3 sm:gap-6"
      : "sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6";

  const gridClass = mobileHorizontal
    ? `no-scrollbar flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 sm:pb-0 sm:overflow-visible ${desktopGridClass}`
    : columns === 3
    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
    : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6";

  if (isLoading) {
    return (
      <div className={gridClass} aria-label="Loading products">
        {Array.from({ length: columns === 3 ? 6 : 4 }).map((_, index) => (
          <div
            key={index}
            className={`flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white animate-pulse ${
              mobileHorizontal ? "w-[245px] shrink-0 snap-start sm:w-auto" : ""
            }`}
          >
            <div className="aspect-[4/3] w-full bg-neutral-200" />
            <div className="p-5 space-y-3">
              <div className="h-3 w-1/3 rounded bg-neutral-200" />
              <div className="h-5 w-4/5 rounded bg-neutral-200" />
              <div className="h-20 w-full rounded-xl bg-neutral-100" />
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="h-9 rounded-lg bg-neutral-200" />
                <div className="h-9 rounded-lg bg-neutral-200" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-[#F8FAFC] px-6 py-12 sm:py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#3B6486]/15 text-[#3B6486] mb-4">
          <SearchX className="h-7 w-7" />
        </div>
        <h3 className="text-lg font-bold text-[#1E293B]">
          No Matching Products Found
        </h3>
        <p className="mt-1.5 max-w-md text-sm text-neutral-600">
          Try adjusting your search keywords or clearing one or more hardware
          filters to explore more products.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#1E293B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3B6486] transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <StaggerGroup staggerSec={0.07} className={gridClass}>
      {products.map((product, index) => (
        <StaggerItem
          key={product.id}
          direction={index % 2 === 0 ? "left" : "right"}
          className={
            mobileHorizontal
              ? "w-[245px] shrink-0 snap-start sm:w-auto h-full"
              : "h-full"
          }
        >
          <ProductCard product={product} />
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
