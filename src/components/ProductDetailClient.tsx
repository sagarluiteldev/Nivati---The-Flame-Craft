"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MinusIcon as Minus,
  PlusIcon as Plus,
  ShoppingBagIcon as ShoppingBag,
} from "@heroicons/react/24/outline";
import { TemplateStarIcon } from "@/components/Icons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import StickyBuyBar from "@/components/StickyBuyBar";
import CrossSell from "@/components/CrossSell";
import { Product, COLORS, FRAGRANCES } from "@/lib/data";
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(COLORS[0].name);
  const [selectedFragrance, setSelectedFragrance] = useState(FRAGRANCES[0]);
  const [specialMessage, setSpecialMessage] = useState("");
  const { addToCart } = useAppContext();

  const showPersonalization = ![
    "Concrete Pots & More",
    "Candle Making Kit",
    "Candle Making Materials",
  ].some((cat) =>
    Array.isArray(product.category)
      ? product.category.includes(cat)
      : product.category === cat
  );

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity,
      image: product.img,
      metadata: showPersonalization
        ? {
            color: selectedColor,
            fragrance: selectedFragrance,
            message: specialMessage,
          }
        : undefined,
    });
  };

  return (
    <main className="relative min-h-screen flex flex-col pt-32 sm:pt-40 bg-creme">
      <Navbar />

      <div className="grow w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-4 pb-16 md:pt-6 md:pb-24">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            {
              label: Array.isArray(product.category)
                ? product.category[0]
                : product.category,
              href: `/shop?category=${encodeURIComponent(
                Array.isArray(product.category)
                  ? product.category[0]
                  : product.category
              )}`,
            },
            { label: product.title },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Gallery & Special Message */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 lg:sticky lg:top-8"
          >
            <div className="flex flex-col-reverse sm:flex-row gap-3">
              {product.gallery.length > 1 && (
                <div className="flex sm:flex-col gap-3 shrink-0">
                  {product.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      aria-label={`View gallery image ${idx + 1}`}
                      className={`w-18 h-18 sm:w-20 sm:h-20 overflow-hidden bg-surface border-2 transition-colors relative cursor-pointer ${
                        activeImage === idx
                          ? "border-olive"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Gallery image ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="aspect-square flex-1 overflow-hidden bg-surface relative border border-ink/10">
                <Image
                  src={product.gallery[activeImage] || product.img}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-opacity duration-500"
                />
              </div>
            </div>

            {showPersonalization && (
              <div className="mt-2 pt-5 border-t border-ink/15">
                <label
                  htmlFor="pdp-special-message"
                  className="text-xs uppercase tracking-widest text-ink/60 font-medium block mb-2.5"
                >
                  Special Message / Notes
                </label>
                <textarea
                  id="pdp-special-message"
                  value={specialMessage}
                  onChange={(e) => setSpecialMessage(e.target.value)}
                  placeholder="Special messages, notes, custom colors, fragrances..."
                  className="w-full bg-surface border border-ink/15 p-4 text-ink text-sm md:text-base focus:outline-none focus:border-olive transition-colors placeholder:text-ink/40 resize-none leading-relaxed"
                  rows={3}
                />
              </div>
            )}
          </motion.div>

          {/* Right: Product Info, Specs, Personalization & Add to Cart */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <div className="flex flex-wrap items-center gap-3 mb-3">
              {product.tag && (
                <span className="px-3 py-1 bg-olive text-creme text-xs font-medium tracking-wider uppercase">
                  {product.tag}
                </span>
              )}
              <span className="px-3 py-1 bg-surface border border-ink/10 text-ink/75 text-xs uppercase tracking-widest rounded-full">
                {Array.isArray(product.category)
                  ? product.category.join(" / ")
                  : product.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-ink mb-3 leading-tight">
              {product.title}
            </h1>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-1 text-olive" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <TemplateStarIcon key={idx} className="w-4 h-4" />
                ))}
              </div>
              <span className="text-xs font-sans text-ink/55 uppercase tracking-wider">
                Hand-Poured in Kathmandu
              </span>
            </div>

            <p className="text-2xl md:text-3xl text-ink font-sans font-bold mb-6">
              Rs {product.price}
            </p>

            <p className="text-base md:text-lg leading-relaxed text-ink/80 mb-8 max-w-xl">
              {product.description}
            </p>

            {/* Aroma Studio 4-Column Spec Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-ink/15 py-4 mb-8 gap-4">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-1">
                  TOP NOTE
                </span>
                <span className="font-serif text-sm text-ink">
                  {product.scentNotes.top}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-1">
                  MID NOTE
                </span>
                <span className="font-serif text-sm text-ink">
                  {product.scentNotes.mid}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-1">
                  BASE NOTE
                </span>
                <span className="font-serif text-sm text-ink">
                  {product.scentNotes.base}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-1">
                  CRAFT
                </span>
                <span className="font-serif text-sm text-ink">Small-Batch Soy</span>
              </div>
            </div>

            {/* Personalization UI */}
            {showPersonalization && (
              <div className="space-y-8 mb-8">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs uppercase tracking-widest text-ink/60 font-medium">
                      Choose Jar Color
                    </label>
                    <span className="text-sm text-olive font-medium">
                      {selectedColor}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {COLORS.map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        className={`relative w-10 h-10 md:w-11 md:h-11 rounded-full border-2 transition-all p-1 group flex items-center justify-center cursor-pointer ${
                          selectedColor === color.name
                            ? "border-olive scale-110 shadow-sm"
                            : "border-transparent hover:scale-105"
                        }`}
                        aria-label={color.name}
                        title={color.name}
                      >
                        <div
                          className="w-full h-full rounded-full shadow-inner"
                          style={{ background: color.hex }}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs uppercase tracking-widest text-ink/60 font-medium">
                      Select Fragrance
                    </label>
                    <span className="text-sm text-olive font-medium">
                      {selectedFragrance}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {FRAGRANCES.map((fragrance) => (
                      <button
                        key={fragrance}
                        type="button"
                        onClick={() => setSelectedFragrance(fragrance)}
                        className={`px-3.5 py-2 text-xs md:text-sm transition-colors border cursor-pointer ${
                          selectedFragrance === fragrance
                            ? "bg-olive text-creme border-olive font-medium"
                            : "bg-surface text-ink/80 border-ink/15 hover:border-olive"
                        }`}
                      >
                        {fragrance}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Add to Cart Area */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2">
              <div className="flex items-center justify-between border border-ink/20 bg-surface p-1 min-w-35">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-ink hover:bg-creme transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-lg font-medium text-ink">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-ink hover:bg-creme transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full sm:flex-1 btn-mesh text-creme py-4 md:py-5 px-8 flex items-center justify-center gap-2.5 font-sans font-medium text-base cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cart — Rs {(product.price * quantity).toFixed(0)}</span>
              </button>
            </div>

            <p className="text-xs font-sans text-ink/55 mt-4 leading-relaxed">
              Prepared fresh in 1–2 business days. Fast delivery across Kathmandu Valley &amp; nationwide shipping across Nepal.
            </p>
          </motion.div>
        </div>

        <CrossSell currentProductId={product.id} category={product.category} />
      </div>

      <StickyBuyBar product={product} />
      <Footer />
    </main>
  );
}
