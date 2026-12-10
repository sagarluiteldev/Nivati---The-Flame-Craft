"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import SplitHeading from "@/components/SplitHeading";

interface NewArrivalsProps {
  products: Product[];
}

const NEW_ARRIVAL_IDS = [
  "iced-latte",
  "iced-strawberry",
  "big-bowl-nest-candle",
];

export default function NewArrivals({ products }: NewArrivalsProps) {
  const selected = NEW_ARRIVAL_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const displayProducts =
    selected.length >= 3 ? selected : products.slice(4, 7);

  return (
    <section className="py-[44px] md:py-[72px] lg:py-[90px] bg-white">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-[24px] sm:gap-[30px] lg:gap-[40px]">
          <div className="flex flex-col items-center justify-center text-center gap-[16px] lg:gap-[20px]">
            <span className="font-sans text-[16px] text-ink leading-[1.2]">
              New Arrival
            </span>
            <SplitHeading
              as="h2"
              text="New Arrival Products"
              className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.2] text-ink"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[16px] sm:gap-[20px] lg:gap-[24px] xl:gap-[28px]">
            {displayProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
