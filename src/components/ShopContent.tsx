"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import FaqSection from "@/components/FaqSection";
import InstagramMarquee from "@/components/InstagramMarquee";
import SplitHeading from "@/components/SplitHeading";
import { Product } from "@/lib/data";
import { getCategoryList, matchesCategory } from "@/lib/catalog";
import {
  getCookie,
  isOptimizationEnabled,
  LAST_CATEGORY_COOKIE_NAME,
  setCookie,
} from "@/lib/cookies";

interface ShopContentProps {
  products: Product[];
}

const ITEMS_PER_PAGE = 12;

export default function ShopContent({ products }: ShopContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";
  const [currentPage, setCurrentPage] = useState(1);
  const [lastCategory, setLastCategory] = useState<string | null>(null);

  useEffect(() => {
    const syncLastCategory = () => {
      if (!isOptimizationEnabled()) {
        setLastCategory(null);
        return;
      }
      const saved = getCookie(LAST_CATEGORY_COOKIE_NAME);
      if (saved && saved !== "All") {
        setLastCategory(saved);
      } else {
        setLastCategory(null);
      }
    };

    syncLastCategory();
    window.addEventListener("nivati:consent-changed", syncLastCategory);
    return () => {
      window.removeEventListener("nivati:consent-changed", syncLastCategory);
    };
  }, []);

  const categories = useMemo(() => getCategoryList(products), [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => matchesCategory(p, activeCategory));
  }, [products, activeCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    if (isOptimizationEnabled()) {
      setCookie(LAST_CATEGORY_COOKIE_NAME, cat);
      setLastCategory(cat === "All" ? null : cat);
    }
    setCurrentPage(1);
    const queryStr = params.toString();
    router.push(queryStr ? `/shop?${queryStr}` : "/shop", { scroll: false });
  };

  return (
    <main className="relative min-h-screen flex flex-col bg-creme">
      <Navbar lightLogo />

      {/* Inner Banner Section */}
      <section className="relative h-[300px] sm:h-[380px] md:h-[460px] lg:h-[560px] pt-[64px] lg:pt-[80px] flex items-center justify-center overflow-hidden bg-olive-deep">
        <Image
          src="/images/shop-banner.jpg"
          alt="Nivati artisanal candles collection"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[50%_62%]"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(rgba(0, 0, 0, 0.42), rgba(0, 0, 0, 0.42))",
          }}
        />

        <div className="relative z-10 w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 flex items-center justify-center text-center">
          <SplitHeading
            as="h1"
            immediate
            text={activeCategory === "All" ? "All Products" : activeCategory}
            className="font-serif text-[32px] sm:text-[38px] lg:text-[44px] font-normal leading-[1.2] text-creme"
          />
        </div>
      </section>

      {/* Exact Aroma Studio All-Product Section (320px Sticky Category List + Product Grid) */}
      <section className="py-[36px] md:py-[80px] lg:py-[100px] bg-creme">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] xl:grid-cols-[260px_1fr] gap-[24px] lg:gap-[32px] xl:gap-[36px] items-start">
            {/* Left Sticky Category List (Horizontal Filter Strip on Mobile, Sticky Sidebar on Desktop) */}
            <aside className="flex flex-col items-start gap-[14px] lg:gap-[30px] lg:sticky lg:top-[60px] w-full overflow-hidden">
              <h2 className="font-serif text-[24px] lg:text-[34px] font-normal leading-[1.2] text-ink">
                Category List
              </h2>

              {activeCategory === "All" && lastCategory && (
                <button
                  type="button"
                  onClick={() => handleCategoryChange(lastCategory)}
                  className="text-left px-3 py-1.5 bg-surface border border-olive/30 text-[12px] font-sans text-olive hover:bg-olive hover:text-creme transition-colors cursor-pointer"
                >
                  Resume: {lastCategory} →
                </button>
              )}

              <ul className="flex flex-row lg:flex-col items-center lg:items-start gap-[8px] lg:gap-y-[10px] list-none p-0 m-0 w-full overflow-x-auto pb-1 lg:pb-0 lg:overflow-visible scrollbar-hide">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  const label = cat === "All" ? "All Products" : cat;
                  return (
                    <li key={cat} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCategoryChange(cat)}
                        className={`lg:hidden px-[14px] py-[8px] border text-[13px] font-sans whitespace-nowrap transition-colors cursor-pointer ${
                          isActive
                            ? "bg-olive text-creme border-olive font-medium"
                            : "bg-surface text-ink border-black/15"
                        }`}
                      >
                        {label}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCategoryChange(cat)}
                        className="hidden lg:inline-block all-link font-sans text-[16px] font-normal text-ink leading-[1.2] py-0.5 cursor-pointer text-left"
                        data-active={isActive ? "true" : undefined}
                      >
                        {label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            {/* Right 3-Column Product Grid + Sharp Pagination */}
            <div>
              {paginatedProducts.length === 0 ? (
                <div className="bg-surface p-12 text-center flex flex-col items-center gap-4">
                  <p className="font-serif text-2xl text-ink">
                    No products found in this category.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("All")}
                    className="px-8 py-3 bg-olive text-white text-sm font-sans font-medium cursor-pointer"
                  >
                    View All Products
                  </button>
                </div>
              ) : (
                <motion.div
                  layout
                  className="grid grid-cols-2 xl:grid-cols-3 gap-[12px] sm:gap-[20px] lg:gap-[24px]"
                >
                  <AnimatePresence mode="popLayout">
                    {paginatedProducts.map((product) => (
                      <motion.div
                        layout
                        key={product.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.25 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Aroma Studio Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Shop pagination"
                  className="mt-[32px] sm:mt-[40px] flex items-center justify-center gap-[8px] sm:gap-[16px] flex-wrap"
                >
                  {safePage > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 340, behavior: "smooth" });
                      }}
                      className="px-[14px] sm:px-[20px] py-[8px] sm:py-[10px] bg-surface border border-black/20 text-[14px] sm:text-[16px] font-sans text-ink hover:bg-olive hover:text-white transition-colors cursor-pointer"
                    >
                      ‹ Previous
                    </button>
                  )}

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => {
                      const isCurrent = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => {
                            setCurrentPage(pageNum);
                            window.scrollTo({ top: 340, behavior: "smooth" });
                          }}
                          aria-current={isCurrent ? "page" : undefined}
                          className={`px-[12px] sm:px-[16px] py-[8px] sm:py-[10px] text-[14px] sm:text-[15px] font-sans border border-black/20 transition-colors cursor-pointer ${
                            isCurrent
                              ? "bg-olive text-white"
                              : "bg-surface text-ink hover:bg-olive hover:text-white"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}

                  {safePage < totalPages && (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 340, behavior: "smooth" });
                      }}
                      className="px-[14px] sm:px-[20px] py-[8px] sm:py-[10px] bg-surface border border-black/20 text-[14px] sm:text-[16px] font-sans text-ink hover:bg-olive hover:text-white transition-colors cursor-pointer"
                    >
                      Next ›
                    </button>
                  )}
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
      <InstagramMarquee />
      <Footer />
    </main>
  );
}
