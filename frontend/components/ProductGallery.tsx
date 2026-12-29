"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductCondition } from "@/lib/types";
import { SMOOTH_EASE } from "./MotionPrimitives";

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
  const safeImages =
    images.length > 0 ? images : ["/images/prod-dell-latitude.jpg"];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-3.5">
      {/* Main Preview Stage */}
      <div className="group relative overflow-hidden rounded-2xl border border-[#D9E1EA] bg-[#F5F7FA] shadow-xs">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${safeImages[activeIndex]}-${activeIndex}`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              className="absolute inset-0"
            >
              <Image
                src={safeImages[activeIndex]}
                alt={`${productName} - View ${activeIndex + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <span aria-hidden="true" className="shine-sweep" />
        </div>

        {/* Condition Badge */}
        <span
          className={`absolute top-4 left-4 z-10 rounded-md px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm ${
            condition === "New"
              ? "bg-[#24364B]"
              : condition === "Refurbished"
              ? "bg-[#3478C8]"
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
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#24364B] shadow-md hover:bg-[#3478C8] hover:text-white active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#24364B] shadow-md hover:bg-[#3478C8] hover:text-white active:scale-95 transition-all cursor-pointer"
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
                className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 bg-[#F5F7FA] transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#3478C8] ring-2 ring-[#3478C8]/20"
                    : "border-[#D9E1EA] hover:border-neutral-400 opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  fill
                  sizes="120px"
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
