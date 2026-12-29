"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryCard } from "./CategoryCard";
import { RevealOnScroll } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

export function CategorySection() {
  const { categories } = useStorefront();

  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex items-end justify-between gap-3 mb-5 sm:mb-9">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#3B6486]">
                Categories
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
                Explore Our Categories
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#1E293B] hover:text-[#3B6486] transition-colors self-start sm:self-auto"
            >
              <span>All Products</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
          {categories.map((category, index) => (
            <RevealOnScroll key={category.id} delayMs={(index % 4) * 30}>
              <CategoryCard category={category} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
