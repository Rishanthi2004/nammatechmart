"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  MemoryStick,
  HardDrive,
  Monitor,
  ArrowLeft,
  PackageX,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Product } from "@/lib/types";
import { ProductGallery } from "./ProductGallery";
import { ProductSpecifications } from "./ProductSpecifications";
import { ProductWhatsAppButton } from "./ProductWhatsAppButton";
import { ProductGrid } from "./ProductGrid";
import { WhatsAppBanner } from "./WhatsAppBanner";
import { useStorefront } from "./StorefrontProvider";

interface LiveProductDetailClientProps {
  productId: string;
  initialProduct: Product | null;
  initialRelated: Product[];
}

function getAvailabilityBadgeClass(availability: string) {
  switch (availability) {
    case "In Stock":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Limited Stock":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "Out of Stock":
      return "bg-red-50 text-red-700 border-red-200";
    default:
      return "bg-neutral-100 text-neutral-700 border-neutral-200";
  }
}

export function LiveProductDetailClient({
  productId,
  initialProduct,
  initialRelated,
}: LiveProductDetailClientProps) {
  const { products: liveProducts } = useStorefront();
  const [fetchedProduct, setFetchedProduct] = useState<Product | null>(null);
  const [fetchedRelated, setFetchedRelated] = useState<Product[]>([]);
  const [lookupFinished, setLookupFinished] = useState(
    Boolean(initialProduct)
  );

  const liveMatch = useMemo(
    () => liveProducts.find((p) => p.id === productId) ?? null,
    [liveProducts, productId]
  );

  const product = liveMatch ?? fetchedProduct ?? initialProduct;

  useEffect(() => {
    if (product) return;
    let ignore = false;
    async function loadSingle() {
      try {
        const res = await apiFetch<{ product: Product; related?: Product[] }>(
          `/public/products/${encodeURIComponent(productId)}`
        );
        if (!ignore && res?.product) {
          setFetchedProduct(res.product);
          if (Array.isArray(res.related)) {
            setFetchedRelated(res.related);
          }
        }
      } catch {
        // Not found in backend or backend offline
      } finally {
        if (!ignore) setLookupFinished(true);
      }
    }
    void loadSingle();
    return () => {
      ignore = true;
    };
  }, [product, productId]);

  const related = useMemo(() => {
    if (fetchedRelated.length > 0) return fetchedRelated;
    if (!product) return initialRelated;
    const matched = liveProducts.filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.brand === product.brand)
    );
    if (matched.length > 0) return matched.slice(0, 4);
    return initialRelated;
  }, [fetchedRelated, initialRelated, liveProducts, product]);

  if (!product && !lookupFinished) {
    return (
      <div className="bg-[#F4F5F7] min-h-screen py-16 px-4">
        <div className="mx-auto max-w-5xl rounded-2xl border border-neutral-200 bg-white p-10 text-center space-y-3 animate-pulse">
          <p className="text-sm font-bold text-neutral-500">
            Loading product specifications...
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-[#F4F5F7] min-h-screen py-20 px-4">
        <div className="mx-auto max-w-lg rounded-3xl border border-neutral-200 bg-white p-10 text-center shadow-xs space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D99B38]/15 text-[#D99B38]">
            <PackageX className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#141619]">
            Product Not Found
          </h1>
          <p className="text-sm text-neutral-600">
            This hardware listing may have been unpublished or removed from our
            catalogue.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-[#D99B38] px-5 py-3 text-sm font-bold text-white hover:bg-[#BD8122] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Browse All Products</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F5F7] min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-neutral-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-neutral-500"
          >
            <Link href="/" className="hover:text-[#D99B38] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <Link
              href="/products"
              className="hover:text-[#D99B38] transition-colors"
            >
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <Link
              href={`/products?category=${encodeURIComponent(product.category)}`}
              className="hover:text-[#D99B38] transition-colors"
            >
              {product.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="text-[#141619] font-semibold truncate">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Two-Column Product Overview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Multi-Image Gallery */}
          <div className="lg:col-span-6">
            <ProductGallery
              images={product.images}
              productName={product.name}
              condition={product.condition}
            />
          </div>

          {/* Right Column: Product Info & WhatsApp Enquiry */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
              {/* Top Meta Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#141619] px-2.5 py-1 text-xs font-bold text-white uppercase tracking-wide">
                    {product.brand}
                  </span>
                  <span
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${getAvailabilityBadgeClass(
                      product.availability
                    )}`}
                  >
                    {product.availability}
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-neutral-500">
                  SKU: {product.sku}
                </span>
              </div>

              {/* Product Title & Model */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141619] leading-tight">
                  {product.name}
                </h1>
                <p className="mt-1.5 text-sm font-semibold text-neutral-500">
                  Model: <span className="text-[#141619]">{product.model}</span>{" "}
                  • Condition:{" "}
                  <span className="text-[#D99B38]">{product.condition}</span>
                </p>
              </div>

              {/* Quick Spec Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F5F7] p-3.5 border border-neutral-100">
                  <Cpu className="h-4 w-4 text-[#D99B38] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      Processor
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#141619]">
                      {product.processor}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F5F7] p-3.5 border border-neutral-100">
                  <MemoryStick className="h-4 w-4 text-[#D99B38] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      Memory (RAM)
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#141619]">
                      {product.ram}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F5F7] p-3.5 border border-neutral-100">
                  <HardDrive className="h-4 w-4 text-[#D99B38] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      Storage
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#141619]">
                      {product.storage}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F5F7] p-3.5 border border-neutral-100">
                  <Monitor className="h-4 w-4 text-[#D99B38] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      Graphics
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#141619]">
                      {product.graphics}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2 pt-2 border-t border-neutral-100">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#141619]">
                  Product Overview
                </h2>
                <p className="text-sm leading-relaxed text-neutral-600">
                  {product.description}
                </p>
              </div>

              {/* Warranty Callout */}
              <div className="flex items-start gap-3 rounded-xl border border-[#D99B38]/30 bg-[#D99B38]/10 p-4">
                <ShieldCheck className="h-5 w-5 text-[#D99B38] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#141619]">
                    Warranty Coverage
                  </p>
                  <p className="text-sm font-semibold text-neutral-800 mt-0.5">
                    {product.warranty}
                  </p>
                </div>
              </div>

              {/* Primary WhatsApp CTA (No public price displayed) */}
              <div className="pt-2 space-y-3">
                <ProductWhatsAppButton
                  product={{
                    id: product.id,
                    name: product.name,
                    sku: product.sku,
                    condition: product.condition,
                    category: product.category,
                  }}
                  className="w-full"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#D99B38]" />
                    Instant WhatsApp enquiry with pre-filled Product ID
                  </span>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1 font-semibold text-[#141619] hover:text-[#D99B38] transition-colors"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back to Catalogue</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Technical Specifications Table */}
        <div className="mt-10 sm:mt-12">
          <ProductSpecifications product={product} />
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14 sm:mt-16">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D99B38]">
                  More Options
                </span>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#141619]">
                  Similar Hardware
                </h2>
              </div>
              <Link
                href="/products"
                className="text-sm font-bold text-[#141619] hover:text-[#D99B38] transition-colors"
              >
                View All Products &rarr;
              </Link>
            </div>
            <ProductGrid products={related} columns={4} />
          </div>
        )}
      </section>

      <WhatsAppBanner />
    </div>
  );
}
