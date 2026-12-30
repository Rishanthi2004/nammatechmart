"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  InteractiveCard,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

export function CategorySection() {
  const { categories } = useStorefront();

  const findCat = (name: string, fallbackHref: string, fallbackImg: string) => {
    const match = categories.find((c) => c.name === name);
    return {
      name: match?.name ?? name,
      href: match?.href ?? fallbackHref,
      image: match?.image ?? fallbackImg,
    };
  };

  const primaryTile = findCat(
    "New Laptops",
    "/laptops?condition=New",
    "/images/prod-asus-laptop.jpg"
  );
  const secondaryTile = findCat(
    "Gaming PCs",
    "/gaming-pcs",
    "/images/prod-gaming-pc.jpg"
  );
  const topRightTile = findCat(
    "Monitors",
    "/products?category=Monitors",
    "/images/prod-monitor.jpg"
  );
  const bottomRightTile = findCat(
    "Accessories",
    "/accessories",
    "/images/prod-keyboard-mouse.jpg"
  );

  const extraChips = categories.filter(
    (c) =>
      ![
        primaryTile.name,
        secondaryTile.name,
        topRightTile.name,
        bottomRightTile.name,
      ].includes(c.name)
  );

  return (
    <section className="py-9 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Crisp Left-Aligned Title matching Reference ("Find Yours") */}
        <div className="flex items-end justify-between gap-4 mb-5 sm:mb-7">
          <RevealOnScroll direction="left">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F29935]">
                Hardware Categories
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-[#141619]">
                Find Your Setup
              </h2>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delayMs={70}>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#141619] hover:text-[#F29935] transition-colors"
            >
              <span>All Products</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </RevealOnScroll>
        </div>

        {/* 3-Column Bento Showcase Grid (Blue Tall + Light Tall + 2 Stacked Light Cards) */}
        <StaggerGroup
          staggerSec={0.07}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          {/* Column 1: Featured Blue Gradient Tall Card */}
          <StaggerItem direction="left" className="h-full">
            <InteractiveCard className="h-full rounded-3xl" maxTilt={4}>
              <Link
                href={primaryTile.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#5E7387] via-[#495C6F] to-[#1D2025] p-5 sm:p-6 text-white min-h-[260px] sm:min-h-[360px] lg:min-h-[400px] shadow-[0_18px_40px_rgba(73,92,111,0.24)] transition-all duration-300 hover:shadow-[0_24px_48px_rgba(73,92,111,0.34)]"
              >
                <span aria-hidden="true" className="shine-sweep" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#FFAD4D]">
                      Featured
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                      {primaryTile.name}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#141619] shadow-md transition-transform duration-300 group-hover:scale-110">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>

                <div className="relative mt-4 flex-1 w-full overflow-hidden rounded-2xl bg-white/10 border border-white/15">
                  <Image
                    src={primaryTile.image}
                    alt={primaryTile.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                  />
                </div>
              </Link>
            </InteractiveCard>
          </StaggerItem>

          {/* Column 2: Clean Light Studio Tall Card */}
          <StaggerItem direction="up" className="h-full">
            <InteractiveCard className="h-full rounded-3xl" maxTilt={4}>
              <Link
                href={secondaryTile.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/80 bg-[#F4F5F7] p-5 sm:p-6 text-[#141619] min-h-[260px] sm:min-h-[360px] lg:min-h-[400px] transition-all duration-300 hover:bg-white hover:border-[#F29935]/60 hover:shadow-[0_18px_40px_rgba(20,22,25,0.1)]"
              >
                <span aria-hidden="true" className="shine-sweep" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#F29935]">
                      Custom Rigs
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#141619] group-hover:text-[#F29935] transition-colors">
                      {secondaryTile.name}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#141619] border border-neutral-200 shadow-xs transition-all duration-300 group-hover:bg-[#F29935] group-hover:text-white group-hover:border-[#F29935]">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>

                <div className="relative mt-4 flex-1 w-full overflow-hidden rounded-2xl bg-white border border-neutral-100">
                  <Image
                    src={secondaryTile.image}
                    alt={secondaryTile.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                  />
                </div>
              </Link>
            </InteractiveCard>
          </StaggerItem>

          {/* Column 3: Two Stacked Light Studio Cards */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4 sm:gap-5 h-full">
            {[topRightTile, bottomRightTile].map((tile, idx) => (
              <StaggerItem
                key={tile.name}
                direction={idx === 0 ? "right" : "up"}
                className="h-full"
              >
                <InteractiveCard className="h-full rounded-3xl" maxTilt={4}>
                  <Link
                    href={tile.href}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/80 bg-[#F4F5F7] p-4 sm:p-5 text-[#141619] h-full min-h-[170px] sm:min-h-[188px] transition-all duration-300 hover:bg-white hover:border-[#F29935]/60 hover:shadow-[0_16px_34px_rgba(22, 24, 27,0.09)]"
                  >
                    <span aria-hidden="true" className="shine-sweep" />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-extrabold tracking-tight text-[#141619] group-hover:text-[#F29935] transition-colors truncate">
                        {tile.name}
                      </h3>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#141619] border border-neutral-200 shadow-xs transition-all duration-300 group-hover:bg-[#F29935] group-hover:text-white group-hover:border-[#F29935]">
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>

                    <div className="relative mt-3 flex-1 min-h-[96px] w-full overflow-hidden rounded-xl bg-white border border-neutral-100">
                      <Image
                        src={tile.image}
                        alt={tile.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                      />
                    </div>
                  </Link>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>

        {/* Remaining Category Quick Pills so all 8 categories stay accessible */}
        {extraChips.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {extraChips.map((cat) => (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-[#F4F5F7] px-3.5 py-1.5 text-xs font-bold text-[#141619] hover:border-[#F29935] hover:bg-[#F29935] hover:text-white transition-all"
                >
                  <span>{cat.name}</span>
                  <ArrowRight className="h-3 w-3 opacity-70" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
