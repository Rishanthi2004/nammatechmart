"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryCard } from "./CategoryCard";
import { RevealOnScroll, StaggerGroup, StaggerItem } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

export function CategorySection() {
  const { categories } = useStorefront();

  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Centered Catalogue Header matching Image 2 */}
        <RevealOnScroll direction="up">
          <div className="text-center max-w-xl mx-auto mb-7 sm:mb-11 space-y-2">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#3B6486]">
              Catalogue
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#1E293B]">
              Explore Our Categories
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500">
              Quality-checked laptops, custom desktop rigs, monitors, and hardware components ready for dispatch.
            </p>
          </div>
        </RevealOnScroll>

        <StaggerGroup
          staggerSec={0.06}
          className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5"
        >
          {categories.map((category, index) => (
            <StaggerItem
              key={category.id}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <CategoryCard category={category} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-7 sm:mt-9 flex justify-center">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#1E293B] hover:border-[#3B6486] hover:bg-[#3B6486] hover:text-white transition-all"
          >
            <span>Browse Full Catalogue</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
