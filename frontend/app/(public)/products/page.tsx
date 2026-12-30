import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";
import { ProductsHubClient } from "@/components/ProductsHubClient";
import { getLatestArrivals } from "@/lib/products";

export const metadata: Metadata = {
  title: "All Products Catalogue",
  description:
    "Browse new, refurbished, and second-hand laptops, desktop PCs, gaming rigs, monitors, accessories, and computer components at NAMMA TECH MART.",
};

export default function ProductsPage() {
  const latestProducts = getLatestArrivals(8);

  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductsHubClient initialLatestProducts={latestProducts} />
    </Suspense>
  );
}
