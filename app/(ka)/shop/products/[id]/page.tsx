import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "../../../../lib/site";
import { products } from "../../catalog";
import { ProductDetails } from "../../ProductDetails";

type Props = { params: { id: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = products.find(({ id }) => id === params.id);
  if (!product) notFound();

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `${SITE_URL}/shop/products/${product.id}` },
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  };
}

export default function ProductPage({ params }: Props) {
  const product = products.find(({ id }) => id === params.id);
  if (!product) notFound();
  return <ProductDetails product={product} />;
}
