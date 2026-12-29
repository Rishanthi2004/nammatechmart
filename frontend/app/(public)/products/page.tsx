import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Browse new, refurbished, and used laptops, desktop PCs, gaming PCs, monitors, and accessories at NAMMA TECH MART.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="All Products"
        breadcrumbLabel="All Products"
        description="Browse our checked new, refurbished, and used laptops, desktops, monitors, and accessories."
      />
    </Suspense>
  );
}
