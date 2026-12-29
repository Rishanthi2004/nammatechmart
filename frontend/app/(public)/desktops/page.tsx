import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CatalogueSkeleton } from "@/components/CatalogueSkeleton";

export const metadata: Metadata = {
  title: "Desktop PCs & Workstations",
  description:
    "Explore reliable office and commercial Desktop PCs from Dell OptiPlex and Lenovo ThinkCentre at NAMMA TECH MART.",
};

export default function DesktopsPage() {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ProductCatalogue
        title="Desktop PCs"
        breadcrumbLabel="Desktop PCs"
        description="Dependable commercial mini-towers and workstation desktops built for continuous office productivity, billing, and multi-display setups."
        lockedCategory="Desktop PCs"
        hideCategoryFilter
      />
    </Suspense>
  );
}
