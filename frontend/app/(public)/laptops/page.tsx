import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "New, Refurbished & Used Laptops",
  description:
    "Browse Dell, HP, Lenovo, and ASUS laptops in New, Refurbished, and Used condition at NAMMA TECH MART.",
};

export default function LaptopsPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="Laptops"
        breadcrumbLabel="Laptops"
        description="Compare new, refurbished, and budget-friendly used laptops checked by our team."
        lockedCategory="Laptops"
        categoryOptionsOverride={[
          "New Laptops",
          "Refurbished Laptops",
          "Second-hand Laptops",
        ]}
      />
    </Suspense>
  );
}
