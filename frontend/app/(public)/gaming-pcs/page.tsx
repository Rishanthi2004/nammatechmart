import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "Gaming PCs",
  description:
    "Custom-built RTX and Ryzen Gaming PCs for smooth gaming and video editing at NAMMA TECH MART.",
};

export default function GamingPcsPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="Gaming PCs"
        breadcrumbLabel="Gaming PCs"
        description="Custom-built gaming and video editing PCs with RTX graphics, fast DDR5 RAM, and tested cooling."
        lockedCategory="Gaming PCs"
        hideCategoryFilter
      />
    </Suspense>
  );
}
