"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlassIcon as SearchIcon,
  XMarkIcon as X,
} from "@heroicons/react/24/outline";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/data";
import { getCachedCatalog, setCachedCatalog } from "@/lib/cookies";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [catalogProducts, setCatalogProducts] = useState<typeof products>(products);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const cached = getCachedCatalog();
    if (cached && cached.length > 0) {
      const frameId = window.requestAnimationFrame(() => {
        setCatalogProducts(cached);
      });
      return () => window.cancelAnimationFrame(frameId);
    }

    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setCatalogProducts(data);
          setCachedCatalog(data);
        }
      })
      .catch((err) => {
        console.error("Error loading products for search:", err);
      });
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleEsc);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("keydown", handleEsc);
        document.body.style.overflow = "unset";
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen, onClose]);

  const results =
    query.trim() === ""
      ? []
      : catalogProducts.filter((p) => {
          const categoryMatch = Array.isArray(p.category)
            ? p.category.some((c) => c.toLowerCase().includes(query.toLowerCase()))
            : p.category.toLowerCase().includes(query.toLowerCase());
          return (
            p.title.toLowerCase().includes(query.toLowerCase()) ||
            categoryMatch ||
            p.description.toLowerCase().includes(query.toLowerCase())
          );
        });

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search candles and kits"
          className="fixed inset-0 z-100 flex flex-col justify-start pt-20 px-4 md:px-0"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.42, 0, 0.58, 1] }}
            onClick={onClose}
            className="absolute inset-0 bg-creme/95 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl mx-auto flex flex-col"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-0 right-0 z-10 p-2 text-ink/60 hover:text-olive transition-colors cursor-pointer"
              aria-label="Close search"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="relative border-b border-ink/20 pb-4 mb-8 pr-12">
              <SearchIcon
                className="absolute left-0 top-1/2 -translate-y-1/2 w-7 h-7 text-olive"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search scents, kits..."
                aria-label="Search candles, scents, and kits"
                className="search-popup-input w-full bg-transparent text-3xl md:text-5xl font-serif text-ink outline-none pl-11"
              />
            </div>

            <div className="flex-1 overflow-y-auto max-h-[60vh] scrollbar-hide">
              {query.length > 0 && results.length === 0 && (
                <p className="text-xl text-ink/60 text-center py-12 font-medium">
                  No results found for &quot;{query}&quot;.
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.map((product) => (
                  <Link
                    href={`/shop/${product.id}`}
                    key={product.id}
                    onClick={onClose}
                    className="flex gap-4 items-center p-3 bg-surface hover:bg-olive hover:text-creme transition-colors group"
                  >
                    <div className="w-20 h-20 overflow-hidden bg-creme relative shrink-0">
                      <Image
                        src={product.img}
                        alt={product.title}
                        fill
                        sizes="80px"
                        loading="lazy"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-olive group-hover:text-creme/80 font-medium">
                        {Array.isArray(product.category)
                          ? product.category.join(", ")
                          : product.category}
                      </span>
                      <h4 className="text-lg font-serif text-ink group-hover:text-creme font-medium">
                        {product.title}
                      </h4>
                      <p className="text-ink/75 group-hover:text-creme/90 font-sans text-sm font-bold">
                        Rs {product.price}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {query.length === 0 && (
              <div className="mt-6">
                <p className="text-xs uppercase tracking-widest text-olive mb-4 font-semibold">
                  Trending Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Signature Candles", "Kits", "Moon", "Matcha", "Rose"].map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="px-4 py-2 bg-surface border border-ink/15 text-ink hover:bg-olive hover:text-creme transition-colors text-sm font-medium cursor-pointer"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
