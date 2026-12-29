import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "Desktop PCs",
  description:
    "Reliable Dell and Lenovo office Desktop PCs at NAMMA TECH MART.",
};

export default function DesktopsPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="Desktop PCs"
        breadcrumbLabel="Desktop PCs"
        description="Reliable office and shop desktop PCs built for daily billing, business work, and multi-screen desks."
        lockedCategory="Desktop PCs"
        hideCategoryFilter
      />
    </Suspense>
  );
}
