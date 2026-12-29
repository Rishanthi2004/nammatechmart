import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "New, Refurbished & Second-Hand Laptops",
  description:
    "Shop Dell Latitude, HP EliteBook, Lenovo ThinkPad, and ASUS laptops across New, Refurbished, and Second-hand conditions at NAMMA TECH MART.",
};

export default function LaptopsPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="Laptops"
        breadcrumbLabel="Laptops"
        description="Compare factory-new ultrabooks, 40-point certified refurbished Dell Latitude, HP EliteBook & Lenovo ThinkPad models, and verified second-hand laptops."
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
