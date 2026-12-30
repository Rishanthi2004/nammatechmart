"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CategoryCard } from "./CategoryCard";
import {
  InteractiveCard,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

export function CategorySection() {
  const { categories, products } = useStorefront();

  const countsByCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const product of products) {
      map.set(product.category, (map.get(product.category) ?? 0) + 1);
    }
    return map;
  }, [products]);

  const byId = useMemo(() => {
    const map = new Map(categories.map((c) => [c.id, c]));
    return map;
  }, [categories]);

  const heroLeft = byId.get("new-laptops") ?? categories[0];
  const topRight = byId.get("desktop-pcs") ?? categories[3];
  const bottomLeft = byId.get("gaming-pcs") ?? categories[4];
  const bottomRight = byId.get("monitors") ?? categories[5];

  const featuredIds = new Set(
    [heroLeft?.id, topRight?.id, bottomLeft?.id, bottomRight?.id].filter(
      Boolean
    )
  );
  const remainingCategories = categories.filter(
    (cat) => !featuredIds.has(cat.id)
  );

  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="flex items-end justify-between gap-3">
          <RevealOnScroll direction="left">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Browse Hardware
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                Explore Our Categories
              </h2>
            </div>
          </RevealOnScroll>
          <RevealOnScroll direction="right" delayMs={80}>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors self-start sm:self-auto"
            >
              <span>All Products</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </RevealOnScroll>
        </div>

        {/* Asymmetric Bento Grid (Inspired by Reference Layout 1) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Left Large Featured Bento Tile */}
          {heroLeft && (
            <RevealOnScroll
              direction="left"
              className="lg:col-span-6 lg:row-span-2"
            >
              <InteractiveCard className="h-full rounded-3xl" maxTilt={3.5}>
                <Link
                  href={heroLeft.href}
                  className="group relative flex h-full min-h-[300px] sm:min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/90 bg-[#F8FAFC] p-6 sm:p-8 transition-all duration-300 hover:border-[#2563EB]/60 hover:shadow-[0_24px_48px_rgba(15,23,42,0.1)]"
                >
                  <div className="flex items-start justify-between gap-3 z-10">
                    <div>
                      <span className="text-xs font-bold text-neutral-500">
                        {countsByCategory.get(heroLeft.name) ?? 0} Models Listed
                      </span>
                      <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        {heroLeft.name}
                      </h3>
                      <p className="mt-1.5 max-w-xs text-xs sm:text-sm text-neutral-600">
                        {heroLeft.shortDescription}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-sm border border-neutral-200 group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white transition-all">
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white border border-neutral-200/70">
                    <Image
                      src={heroLeft.image}
                      alt={heroLeft.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                    />
                    <span aria-hidden="true" className="shine-sweep" />
                  </div>
                </Link>
              </InteractiveCard>
            </RevealOnScroll>
          )}

          {/* Top-Right Wide Horizontal Bento Tile */}
          {topRight && (
            <RevealOnScroll direction="right" className="lg:col-span-6">
              <InteractiveCard className="h-full rounded-3xl" maxTilt={3.5}>
                <Link
                  href={topRight.href}
                  className="group relative grid h-full min-h-[195px] grid-cols-12 items-center gap-4 overflow-hidden rounded-3xl border border-neutral-200/90 bg-[#F8FAFC] p-5 sm:p-6 transition-all duration-300 hover:border-[#2563EB]/60 hover:shadow-[0_20px_40px_rgba(15,23,42,0.09)]"
                >
                  <div className="col-span-7 space-y-2 z-10">
                    <span className="text-xs font-bold text-neutral-500">
                      {countsByCategory.get(topRight.name) ?? 0} Models Listed
                    </span>
                    <h3 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {topRight.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2">
                      {topRight.shortDescription}
                    </p>
                    <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-[#2563EB]">
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                  <div className="col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white border border-neutral-200/70">
                    <Image
                      src={topRight.image}
                      alt={topRight.name}
                      fill
                      sizes="(max-width: 1024px) 45vw, 22vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />
                    <span aria-hidden="true" className="shine-sweep" />
                  </div>
                </Link>
              </InteractiveCard>
            </RevealOnScroll>
          )}

          {/* Bottom-Right Two Square Bento Tiles */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
            {[bottomLeft, bottomRight].filter(Boolean).map((cat, idx) => (
              <RevealOnScroll
                key={cat!.id}
                direction={idx === 0 ? "left" : "right"}
                delayMs={idx * 70}
              >
                <InteractiveCard className="h-full rounded-3xl" maxTilt={4}>
                  <Link
                    href={cat!.href}
                    className="group relative flex h-full min-h-[195px] flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/90 bg-[#F8FAFC] p-4 sm:p-5 transition-all duration-300 hover:border-[#2563EB]/60 hover:shadow-[0_18px_36px_rgba(15,23,42,0.09)]"
                  >
                    <div className="flex items-start justify-between gap-2 z-10">
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold text-neutral-500">
                          {countsByCategory.get(cat!.name) ?? 0} Models
                        </span>
                        <h3 className="mt-0.5 truncate text-sm sm:text-lg font-extrabold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                          {cat!.name}
                        </h3>
                      </div>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#0F172A] border border-neutral-200 group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white transition-all">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl bg-white border border-neutral-200/70">
                      <Image
                        src={cat!.image}
                        alt={cat!.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 22vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                      />
                      <span aria-hidden="true" className="shine-sweep" />
                    </div>
                  </Link>
                </InteractiveCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        {/* Remaining 4 Categories Row (Keeps All 8 Categories Directly Accessible) */}
        {remainingCategories.length > 0 && (
          <StaggerGroup
            staggerSec={0.06}
            className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5 pt-1"
          >
            {remainingCategories.map((category, index) => (
              <StaggerItem
                key={category.id}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <CategoryCard category={category} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </div>
    </section>
  );
}
