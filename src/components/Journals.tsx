"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StarIcon as Star } from "@heroicons/react/24/solid";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import SplitHeading from "@/components/SplitHeading";

const reviews = [
  {
    name: "Shreya Shrestha",
    badge: "Verified Maker",
    quote:
      "The beginner's kit completely changed my weekend routine. The instructions were so easy to follow, and the scent fills my entire living space.",
    scent: "Vanilla & Tonka",
    rating: 5,
  },
  {
    name: "Sneha Gurung",
    badge: "Verified Buyer",
    quote:
      "The unboxing experience alone is worth it. Absolutely stunning packaging, eco-friendly, and the soy candle burns cleanly with zero soot.",
    scent: "Lavender & Sage",
    rating: 5,
  },
  {
    name: "Aayusha Karki",
    badge: "Verified Buyer",
    quote:
      "The most aesthetic candles I've ever owned. They feel like miniature sculptural art pieces on my table and smell divine even unlit.",
    scent: "Amber & Jasmine",
    rating: 5,
  },
  {
    name: "Prashanti Thapa",
    badge: "Workshop Maker",
    quote:
      "Attending the candle crafting workshop was such a mindful, calming experience. Learning scent notes made me appreciate hand-poured crafts so much more.",
    scent: "Rose & Sandalwood",
    rating: 5,
  },
  {
    name: "Rohan Maharjan",
    badge: "Verified Buyer",
    quote:
      "Ordered the concrete jar candle for our studio. The craftsmanship is solid, minimalist, and the subtle scent throw is top tier.",
    scent: "Cedar & Bergamot",
    rating: 5,
  },
  {
    name: "Anushka Sharma",
    badge: "Verified Buyer",
    quote:
      "Scent throw is 10/10! Gentle, soothing, and fills the room without being overpowering. Perfect for evening unwinding.",
    scent: "Fig & White Musk",
    rating: 5,
  },
];

export default function Journals() {
  const [isMobile, setIsMobile] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const itemsPerPage = isMobile ? 1 : 2;
  const totalPages = Math.ceil(reviews.length / itemsPerPage);
  const safeIndex = index % totalPages;

  const handlePrev = () => setIndex((prev) => (prev - 1 + totalPages) % totalPages);
  const handleNext = () => setIndex((prev) => (prev + 1) % totalPages);

  const currentReviews = reviews.slice(
    safeIndex * itemsPerPage,
    safeIndex * itemsPerPage + itemsPerPage
  );

  return (
    <section id="journals" className="py-16 lg:py-24 bg-creme overflow-hidden">
      <div className="max-w-[1830px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-sans text-sm uppercase tracking-[0.2em] text-olive font-medium block mb-3">
              Community Notes
            </span>
            <SplitHeading
              as="h2"
              text="Customer Journals"
              className="font-serif text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.2] text-ink"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="w-11 h-11 bg-surface border border-ink/15 hover:bg-olive hover:text-creme text-ink flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous reviews"
            >
              <ChevronLeftIcon className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-11 h-11 bg-surface border border-ink/15 hover:bg-olive hover:text-creme text-ink flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next reviews"
            >
              <ChevronRightIcon className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${safeIndex}-${isMobile ? "m" : "d"}`}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {currentReviews.map((review) => (
              <article
                key={review.name}
                className="bg-surface border border-ink/10 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 min-h-[280px]"
              >
                <div className="space-y-5">
                  <div className="flex items-center gap-1 text-olive" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="font-serif text-xl sm:text-2xl text-ink leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-ink/10 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-serif text-lg text-ink">{review.name}</div>
                    <div className="font-sans text-xs text-ink/55 uppercase tracking-wider">
                      {review.badge}
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-olive text-creme text-xs font-sans font-medium">
                    {review.scent}
                  </span>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
