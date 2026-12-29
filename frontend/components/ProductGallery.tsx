"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductCondition } from "@/lib/types";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  condition: ProductCondition;
}

export function ProductGallery({
  images,
  productName,
  condition,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeImages = images.length > 0 ? images : ["/images/prod-dell-latitude.jpg"];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-3.5">
      {/* Main Preview Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8FAFC] shadow-xs">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={safeImages[activeIndex]}
            alt={`${productName} - View ${activeIndex + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-opacity duration-300"
          />
        </div>

        {/* Condition Badge */}
        <span
          className={`absolute top-4 left-4 rounded-md px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm ${
            condition === "New"
              ? "bg-[#1E293B]"
              : condition === "Refurbished"
              ? "bg-[#3B6486]"
              : "bg-neutral-700"
          }`}
        >
          {condition}
        </span>

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1E293B] shadow-md hover:bg-[#3B6486] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1E293B] shadow-md hover:bg-[#3B6486] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {safeImages.map((img, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select image ${idx + 1}`}
                className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 bg-[#F8FAFC] transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#3B6486] ring-2 ring-[#3B6486]/20"
                    : "border-neutral-200 hover:border-neutral-400 opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
