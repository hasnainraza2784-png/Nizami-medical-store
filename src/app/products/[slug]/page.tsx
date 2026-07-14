import { products, reviews } from "@/lib/data";
import { notFound } from "next/navigation";
import ProductDetailClient from "./client";

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find(p => p.slug === slug);
  if (!product) return notFound();

  const productReviews = reviews.filter(r => r.productId === product.id);
  const related = products.filter(p => p.collection === product.collection && p.id !== product.id).slice(0, 4);

  return <ProductDetailClient product={product} reviews={productReviews} related={related} />;
}
