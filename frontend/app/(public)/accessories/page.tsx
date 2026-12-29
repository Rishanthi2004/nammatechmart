import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "Accessories",
  description:
    "Keyboards, mice, monitors, and desk accessories at NAMMA TECH MART.",
};

export default function AccessoriesPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="Accessories"
        breadcrumbLabel="Accessories"
        description="Wireless keyboards, quiet mice, monitors, and useful computer accessories."
        lockedCategory="Accessories"
        hideCategoryFilter
      />
    </Suspense>
  );
}
