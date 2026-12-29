import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "All Products Catalogue",
  description:
    "Browse new, refurbished, and second-hand laptops, desktop PCs, gaming rigs, monitors, accessories, and computer components at NAMMA TECH MART.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="All Products"
        breadcrumbLabel="All Products"
        description="Explore our complete inventory of quality-checked laptops, commercial desktops, gaming PCs, monitors, accessories, and components."
      />
    </Suspense>
  );
}
