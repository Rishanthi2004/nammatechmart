"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight, MessageCircle, Cpu } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCatalogue } from "./ProductCatalogue";
import { ProductCard } from "./ProductCard";
import {
  InteractiveCard,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

interface ProductsHubClientProps {
  initialLatestProducts: Product[];
}

const BRAND_LOGOS = [
  { name: "DELL", href: "/products?brand=Dell" },
  { name: "HP", href: "/products?brand=HP" },
  { name: "LENOVO", href: "/products?brand=Lenovo" },
  { name: "ASUS", href: "/products?brand=ASUS" },
  { name: "INTEL", href: "/laptops" },
  { name: "NVIDIA", href: "/gaming-pcs" },
];

const BOTTOM_PROMO_CARDS = [
  {
    title: "Certified Refurbished",
    subtitle: "40-Point Hardware Tested",
    href: "/laptops?condition=Refurbished",
    image: "/images/prod-dell-latitude.jpg",
  },
  {
    title: "QHD Studio Monitors",
    subtitle: "27-Inch IPS & USB-C",
    href: "/products?category=Monitors",
    image: "/images/prod-monitor.jpg",
  },
  {
    title: "PC Parts & Upgrades",
    subtitle: "NVMe SSDs & DDR5 RAM",
    href: "/products?category=Computer+Components",
    image: "/images/prod-ssd-ram.jpg",
  },
];

export function ProductsHubClient({
  initialLatestProducts,
}: ProductsHubClientProps) {
  const { products, getGeneralWhatsAppHref, recordWhatsAppClick } =
    useStorefront();

  const featuredStrip = useMemo(() => {
    const source = products.length > 0 ? products : initialLatestProducts;
    const featured = source.filter((p) => p.featured);
    return (featured.length >= 4 ? featured : source).slice(0, 4);
  }, [initialLatestProducts, products]);

  return (
    <div className="bg-[#F4F5F7] min-h-screen">
      {/* Compact Breadcrumb + Header */}
      <div className="bg-white border-b border-neutral-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-neutral-500 mb-2"
          >
            <Link href="/" className="hover:text-[#F29935] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="text-[#141619] font-semibold">Products</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#141619]">
                Product Catalogue
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-neutral-600">
                Quality-checked laptops, custom gaming rigs, workstation desktops, monitors &amp; upgrades.
              </p>
            </div>
            <a
              href={getGeneralWhatsAppHref()}
              onClick={() =>
                recordWhatsAppClick({
                  category: "Products",
                  source: "catalogue_header",
                })
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F29935] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#DF8520] transition-colors self-start md:self-auto"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Ask Specialist on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Band 1: Top 2-Column Hardware Spotlight Promo Cards (matching reference top row) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <RevealOnScroll direction="left">
            <InteractiveCard className="rounded-2xl h-full" maxTilt={4}>
              <Link
                href="/laptops?condition=New"
                className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#141619] via-[#101214] to-[#272A2E] p-5 sm:p-7 text-white shadow-lg border border-white/10 hover:border-[#F29935] transition-all h-full min-h-[168px]"
              >
                <span aria-hidden="true" className="shine-sweep" />
                <div className="space-y-2 z-10 max-w-[56%]">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#D4D7C5]">
                    Enterprise Series
                  </span>
                  <h2 className="text-lg sm:text-2xl font-black leading-tight">
                    Business Ultrabooks Worldwide
                  </h2>
                  <p className="text-xs text-neutral-300">
                    Latitude • EliteBook • Zenbook
                  </p>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold text-[#D4D7C5] group-hover:text-white transition-colors">
                    <span>Explore Laptops</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <div className="relative h-28 w-36 sm:h-36 sm:w-48 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/5">
                  <Image
                    src="/images/prod-asus-laptop.jpg"
                    alt="Business Ultrabooks"
                    fill
                    sizes="200px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </Link>
            </InteractiveCard>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delayMs={80}>
            <InteractiveCard className="rounded-2xl h-full" maxTilt={4}>
              <Link
                href="/laptops?condition=Refurbished"
                className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#101214] via-[#141619] to-[#DF8520] p-5 sm:p-7 text-white shadow-lg border border-white/10 hover:border-[#F29935] transition-all h-full min-h-[168px]"
              >
                <span aria-hidden="true" className="shine-sweep" />
                <div className="space-y-2 z-10 max-w-[56%]">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#D4D7C5]">
                    40-Point Tested
                  </span>
                  <h2 className="text-lg sm:text-2xl font-black leading-tight">
                    Certified Refurbished Deals
                  </h2>
                  <p className="text-xs text-neutral-300">
                    Up to 6 Months Store Warranty
                  </p>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold text-[#D4D7C5] group-hover:text-white transition-colors">
                    <span>View Refurbished</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <div className="relative h-28 w-36 sm:h-36 sm:w-48 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/5">
                  <Image
                    src="/images/refurbished-laptops.jpg"
                    alt="Certified Refurbished Laptops"
                    fill
                    sizes="200px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </Link>
            </InteractiveCard>
          </RevealOnScroll>
        </div>
      </section>

      {/* Band 2: Featured Products Strip (matching reference Featured Products row) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <RevealOnScroll direction="up">
          <div className="text-center mb-6">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F29935]">
              Curated Selection
            </span>
            <h2 className="mt-1 text-xl sm:text-2xl font-black tracking-tight text-[#141619]">
              Featured Products
            </h2>
          </div>
        </RevealOnScroll>

        <StaggerGroup
          staggerSec={0.06}
          className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5"
        >
          {featuredStrip.map((product, index) => (
            <StaggerItem
              key={product.id}
              direction={index % 2 === 0 ? "left" : "right"}
              className="w-[245px] shrink-0 snap-start sm:w-auto h-full"
            >
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Band 3: Center Full-Width Feature Banner (matching "Latest Gaming Console" section) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <RevealOnScroll direction="up">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#101214] via-[#141619] to-[#101214] text-white shadow-xl border border-white/10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#F29935]/30 blur-3xl"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-6 sm:p-10 lg:px-14">
              <RevealOnScroll
                direction="left"
                className="lg:col-span-6 space-y-3.5"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#D4D7C5]">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Custom Performance Builds</span>
                </span>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                  Latest Gaming &amp; Creator PCs
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300 max-w-md">
                  RTX 4060 &amp; 4070 Super custom rigs, high-airflow cases, DDR5 memory, and stress-tested thermals.
                </p>
                <div className="pt-2">
                  <Link
                    href="/gaming-pcs"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[#F29935] px-6 py-3 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-[#F29935]/30 hover:bg-[#DF8520] active:scale-95 transition-all"
                  >
                    <span>Explore Gaming PCs</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </RevealOnScroll>

              <RevealOnScroll
                direction="right"
                delayMs={90}
                className="lg:col-span-6 flex justify-center lg:justify-end"
              >
                <InteractiveCard className="w-full max-w-[420px] rounded-2xl" maxTilt={4}>
                  <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
                    <Image
                      src="/images/prod-gaming-pc.jpg"
                      alt="Custom RTX Gaming PCs"
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <span aria-hidden="true" className="shine-sweep" />
                  </div>
                </InteractiveCard>
              </RevealOnScroll>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Band 4: Trending & Complete Searchable / Filterable Catalogue */}
      <ProductCatalogue
        title="All Products"
        breadcrumbLabel="All Products"
        description="Explore our complete inventory of quality-checked laptops, commercial desktops, gaming PCs, monitors, accessories, and components."
      />

      {/* Band 5: Clickable Brand Strip (matching monochrome brand row) */}
      <section className="border-y border-neutral-200/80 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 items-center text-center">
            {BRAND_LOGOS.map((brand) => (
              <Link
                key={brand.name}
                href={brand.href}
                className="rounded-xl py-2.5 text-sm sm:text-base font-black tracking-[0.22em] text-neutral-400 hover:text-[#F29935] hover:bg-[#F4F5F7] transition-colors"
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 6: Bottom 3-Column Hardware Highlight Strip (matching reference bottom 3 cards) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <StaggerGroup
          staggerSec={0.07}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          {BOTTOM_PROMO_CARDS.map((card, idx) => (
            <StaggerItem
              key={card.title}
              direction={idx % 2 === 0 ? "left" : "right"}
            >
              <InteractiveCard className="rounded-2xl h-full" maxTilt={4}>
                <Link
                  href={card.href}
                  className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-[#141619] p-5 text-white shadow-md border border-white/10 hover:border-[#F29935] transition-all h-full"
                >
                  <span aria-hidden="true" className="shine-sweep" />
                  <div className="space-y-1.5 z-10">
                    <h3 className="text-base sm:text-lg font-extrabold leading-tight group-hover:text-[#D4D7C5] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-neutral-300">{card.subtitle}</p>
                    <span className="inline-flex items-center gap-1 pt-1 text-[11px] font-bold uppercase tracking-wider text-[#D4D7C5]">
                      <span>Explore</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/5">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="110px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </Link>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </div>
  );
}
