"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  XMarkIcon as X,
  ShoppingBagIcon as ShoppingBag,
  PlusIcon as Plus,
  MinusIcon as Minus,
} from "@heroicons/react/24/outline";
import { Product, COLORS, FRAGRANCES } from "@/lib/data";
import { useAppContext } from "@/context/AppContext";

interface Props {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, isOpen, onClose }: Props) {
  const { addToCart } = useAppContext();
  const [selectedColor, setSelectedColor] = useState(COLORS[0].name);
  const [selectedFragrance, setSelectedFragrance] = useState(FRAGRANCES[0]);
  const [specialMessage, setSpecialMessage] = useState("");
  const [quantity, setQuantity] = useState(1);

  const modalRef = useRef<HTMLDivElement>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalBodyPaddingRight = document.body.style.paddingRight;

      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedColor(COLORS[0].name);
      setSelectedFragrance(FRAGRANCES[0]);
      setSpecialMessage("");
      setQuantity(1);

      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
        document.body.style.paddingRight = originalBodyPaddingRight;
      };
    }
  }, [isOpen, product?.id]);

  useEffect(() => {
    if (!isOpen) return;

    const modal = modalRef.current;
    if (!modal) return;

    const focusableElements = modal.querySelectorAll<HTMLElement>(
      'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    firstElement.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!product) return null;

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
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={product.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overscroll-contain"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.42, 0, 0.58, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-olive-deep/40 backdrop-blur-sm touch-none"
          />
          <motion.div
            ref={modalRef}
            data-lenis-prevent
            onWheel={(e) => {
              if (
                contentScrollRef.current &&
                !contentScrollRef.current.contains(e.target as Node)
              ) {
                contentScrollRef.current.scrollTop += e.deltaY;
              }
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-225 bg-creme border border-ink/15 shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[85vh] min-h-0 z-10 overscroll-contain"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-white border border-ink/15 hover:bg-olive hover:text-creme text-ink flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Section */}
            <div className="shrink-0 md:w-1/2 relative min-h-56 sm:min-h-72 md:h-auto bg-surface overflow-hidden">
              <motion.img
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.42, 0, 0.58, 1] }}
                src={product.img}
                alt={product.title}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            </div>

            {/* Content Section */}
            <div
              ref={contentScrollRef}
              data-lenis-prevent
              className="flex-1 md:w-1/2 p-6 sm:p-8 lg:p-10 overflow-y-auto min-h-0 overscroll-contain flex flex-col scrollbar-hide"
            >
              <span className="text-[11px] font-sans font-medium tracking-[0.2em] uppercase text-olive mb-2 block">
                {Array.isArray(product.category)
                  ? product.category.join(" / ")
                  : product.category}
              </span>
              <h2 className="text-2xl lg:text-3xl font-serif text-ink mb-2 leading-tight">
                {product.title}
              </h2>
              <p className="text-xl font-sans font-bold text-ink mb-6">
                Rs {product.price}
              </p>

              {showPersonalization ? (
                <div className="space-y-6 border-t border-ink/15 pt-6 mb-8">
                  <div>
                    <label className="text-[11px] uppercase tracking-widest text-ink/60 block mb-3 font-medium">
                      Choose Jar Color:{" "}
                      <span className="text-ink font-semibold">{selectedColor}</span>
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {COLORS.map((color) => (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => setSelectedColor(color.name)}
                          className={`relative w-9 h-9 rounded-full border-2 transition-all p-0.5 flex items-center justify-center cursor-pointer ${
                            selectedColor === color.name
                              ? "border-olive scale-110"
                              : "border-transparent hover:scale-105"
                          }`}
                          aria-label={color.name}
                          title={color.name}
                        >
                          <div
                            className={`w-full h-full rounded-full shadow-inner ${
                              color.name === "Custom" ? "animate-spin-slow" : ""
                            }`}
                            style={{ background: color.hex }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-widest text-ink/60 block mb-3 font-medium">
                      Select Fragrance
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {FRAGRANCES.map((fragrance) => (
                        <button
                          key={fragrance}
                          type="button"
                          onClick={() => setSelectedFragrance(fragrance)}
                          className={`px-3 py-1.5 text-xs transition-colors border cursor-pointer ${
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

                  <div>
                    <label
                      htmlFor="quickview-message"
                      className="text-[11px] uppercase tracking-widest text-ink/60 block mb-2 font-medium"
                    >
                      Special Message
                    </label>
                    <textarea
                      id="quickview-message"
                      value={specialMessage}
                      onChange={(e) => setSpecialMessage(e.target.value)}
                      placeholder="Special messages, notes, custom colors, fragrances..."
                      className="w-full bg-surface border border-ink/15 p-3.5 text-ink focus:outline-none focus:border-olive transition-colors placeholder:text-ink/40 resize-none text-sm leading-relaxed"
                      rows={2}
                    />
                  </div>
                </div>
              ) : (
                product.scentNotes.top !== "Unscented" &&
                product.scentNotes.top !== "Customize your own" && (
                  <div className="mb-8 p-5 bg-surface border border-ink/10">
                    <h4 className="font-serif text-lg text-ink mb-3">
                      Product Details
                    </h4>
                    <ul className="space-y-2.5 text-sm text-ink/80">
                      <li className="flex gap-4">
                        <span className="w-12 font-medium text-ink/50 uppercase tracking-widest text-[10px]">
                          Top:
                        </span>
                        {product.scentNotes.top}
                      </li>
                      <li className="flex gap-4">
                        <span className="w-12 font-medium text-ink/50 uppercase tracking-widest text-[10px]">
                          Mid:
                        </span>
                        {product.scentNotes.mid}
                      </li>
                      <li className="flex gap-4">
                        <span className="w-12 font-medium text-ink/50 uppercase tracking-widest text-[10px]">
                          Base:
                        </span>
                        {product.scentNotes.base}
                      </li>
                    </ul>
                  </div>
                )
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 mt-auto border-t border-ink/10">
                <div className="flex items-center justify-between border border-ink/20 bg-surface p-1 min-w-30">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 flex items-center justify-center text-ink hover:bg-creme transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-base font-medium text-ink">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-10 flex items-center justify-center text-ink hover:bg-creme transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 btn-mesh text-creme py-3.5 px-6 flex items-center justify-center gap-2.5 font-sans font-medium tracking-wider text-xs uppercase cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
