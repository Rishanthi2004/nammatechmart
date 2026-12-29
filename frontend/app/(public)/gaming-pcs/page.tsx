import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "Gaming PCs & Creator Rigs",
  description:
    "Custom-built RTX and Ryzen Gaming PCs engineered for high-FPS gaming, video editing, and 3D rendering at NAMMA TECH MART.",
};

export default function GamingPcsPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="Gaming PCs"
        breadcrumbLabel="Gaming PCs"
        description="Precision-built custom gaming and creator rigs featuring NVIDIA GeForce RTX graphics, DDR5 memory, and stress-tested airflow cooling."
        lockedCategory="Gaming PCs"
        hideCategoryFilter
      />
    </Suspense>
  );
}
