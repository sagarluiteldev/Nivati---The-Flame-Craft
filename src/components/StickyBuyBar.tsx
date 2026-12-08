"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { ShoppingBagIcon as ShoppingBag } from "@heroicons/react/24/outline";
import { Product } from "@/lib/data";
import { useAppContext } from "@/context/AppContext";

interface Props {
  product: Product;
}

export default function StickyBuyBar({ product }: Props) {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);
  const { addToCart } = useAppContext();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsVisible(latest > 600);
  });

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: 1,
      image: product.img,
    });
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-0 left-0 right-0 z-40 bg-creme/95 backdrop-blur-md border-t border-ink/15 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-10px_40px_rgba(0,0,0,0.06)]"
    >
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 flex items-center justify-between gap-4">
        <div className="hidden md:flex items-center gap-4">
          <Image
            src={product.img}
            alt={product.title}
            width={48}
            height={48}
            loading="lazy"
            className="w-12 h-12 object-cover bg-surface"
          />
          <div>
            <h4 className="font-serif text-ink text-lg">{product.title}</h4>
            <p className="text-ink/70 text-sm font-sans font-bold">
              Rs {product.price}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 w-full md:w-auto">
          <div className="md:hidden flex-1 min-w-0">
            <p className="font-serif text-ink text-base truncate leading-tight">
              {product.title}
            </p>
            <p className="text-ink/75 text-xs font-sans font-bold">
              Rs {product.price}
            </p>
          </div>
          <div className="hidden sm:block text-ink font-sans font-bold text-lg mr-2">
            Rs {product.price}
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="shrink-0 sm:flex-1 md:flex-none btn-mesh text-creme px-5 sm:px-7 py-3 flex items-center justify-center gap-2 font-sans font-medium text-sm cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" /> Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
