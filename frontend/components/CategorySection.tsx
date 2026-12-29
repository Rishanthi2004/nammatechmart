"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryCard } from "./CategoryCard";
import { RevealOnScroll, StaggerGroup, StaggerItem } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

export function CategorySection() {
  const { categories } = useStorefront();

  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-3 mb-5 sm:mb-9">
          <RevealOnScroll direction="left">
            <div>
              <span className="inline-block rounded-full bg-[#8FAE91]/20 border border-[#8FAE91]/50 px-3 py-0.5 text-xs font-bold uppercase tracking-widest text-[#343D35]">
                Shop by Category
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#343D35]">
                Explore Our Categories
              </h2>
            </div>
          </RevealOnScroll>
          <RevealOnScroll direction="right" delayMs={80}>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#343D35] hover:text-[#C87955] transition-colors self-start sm:self-auto"
            >
              <span>View Products</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </RevealOnScroll>
        </div>

        <StaggerGroup
          staggerSec={0.07}
          className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5"
        >
          {categories.map((category, index) => (
            <StaggerItem
              key={category.id}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <CategoryCard category={category} colorIndex={index} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
