import type { Metadata } from "next";
import {
  PRODUCTS,
  getProductById,
  getRelatedProducts,
} from "@/lib/products";
import { LiveProductDetailClient } from "@/components/LiveProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return {
      title: "Product Specifications | NAMMA TECH MART",
      description:
        "View full hardware specifications, warranty coverage, and enquire on WhatsApp at NAMMA TECH MART.",
    };
  }
  return {
    title: `${product.name} (${product.condition})`,
    description: `${product.brand} ${product.model} — ${product.processor}, ${product.ram}, ${product.storage}. Enquire on WhatsApp at NAMMA TECH MART.`,
  };
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/product/[id]">) {
  const { id } = await params;
  const product = getProductById(id) ?? null;
  const related = product ? getRelatedProducts(product, 4) : [];

  return (
    <LiveProductDetailClient
      productId={id}
      initialProduct={product}
      initialRelated={related}
    />
  );
}
