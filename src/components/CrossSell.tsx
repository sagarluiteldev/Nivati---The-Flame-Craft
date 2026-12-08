"use client";

import Link from "next/link";
import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

interface Props {
  currentProductId: string;
  category: string | string[];
}

export default function CrossSell({ currentProductId, category }: Props) {
  const recommendations = products
    .filter((p) => {
      const pCats = Array.isArray(p.category) ? p.category : [p.category];
      const targetCats = Array.isArray(category) ? category : [category];
      const isRelated = pCats.some((cat) => targetCats.includes(cat));
      return isRelated && p.id !== currentProductId;
    })
    .slice(0, 4);

  if (recommendations.length < 4) {
    const backfills = products
      .filter(
        (p) =>
          p.id !== currentProductId &&
          !recommendations.find((r) => r.id === p.id)
      )
      .slice(0, 4 - recommendations.length);
    recommendations.push(...backfills);
  }

  if (recommendations.length === 0) return null;

  return (
    <div className="py-20 border-t border-ink/15 mt-16 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif text-ink mb-2">
            You May Also Like
          </h2>
          <p className="text-ink/70 font-sans text-sm sm:text-base">
            Explore more from our{" "}
            {Array.isArray(category)
              ? category[0].toLowerCase()
              : category.toLowerCase()}{" "}
            collection.
          </p>
        </div>
        <Link
          href="/shop"
          className="link-sliding-line font-sans text-sm font-medium text-olive py-1"
        >
          <span>View All Products</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendations.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
