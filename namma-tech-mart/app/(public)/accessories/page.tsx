import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "Computer Accessories & Peripherals",
  description:
    "Discover wireless mechanical keyboards, ergonomic mice, monitors, and genuine computer accessories at NAMMA TECH MART.",
};

export default function AccessoriesPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="Accessories & Peripherals"
        breadcrumbLabel="Accessories"
        description="Upgrade your desk with tactile wireless mechanical keyboards, ergonomic mice, and essential computing peripherals."
        lockedCategory="Accessories"
        hideCategoryFilter
      />
    </Suspense>
  );
}
