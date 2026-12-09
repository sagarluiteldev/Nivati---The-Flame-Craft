"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface ShowcaseItem {
  id: string;
  label: string;
  heading: string;
  mainImage: string;
  secondaryImage: string;
  quote: string;
  href: string;
}

const AUTO_ADVANCE_MS = 3000;

const showcaseItems: ShowcaseItem[] = [
  {
    id: "diy-kits",
    label: "DIY Making Kits",
    heading: "Craft Your Own Candles at Home",
    mainImage: "/images/IMG_4201.jpg",
    secondaryImage: "/images/IMG_4187.PNG",
    quote:
      "“Everything you need in one curated box, from wax and wicks to moulds and fragrance oils, to pour your own sanctuary.”",
    href: "/shop?category=Candle%20Making%20Kit",
  },
  {
    id: "concrete-jars",
    label: "Concrete Jars",
    heading: "Handmade Candles for Every Moment",
    mainImage: "/images/IMG_4067.jpg",
    secondaryImage: "/images/IMG_4069.jpg",
    quote:
      "“Many candles smell great when lit, but our candle delivers ambiance, comfort, and lasting memories.”",
    href: "/shop?category=Concrete%20Jar%20Candles",
  },
  {
    id: "gel-soy",
    label: "Gel & Soy Blends",
    heading: "Artisan Gel & Soy Wax Candles",
    mainImage: "/images/IMG_4136.jpg",
    secondaryImage: "/images/IMG_4326.jpg",
    quote:
      "“A playful fusion of crystal clear gel and creamy soy wax crafted for warm, soothing rituals.”",
    href: "/shop?category=Gel%26Soy%20Jar",
  },
];

export default function ShowcaseTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = showcaseItems[activeIndex];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseItems.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  return (
    <section className="w-full bg-creme overflow-hidden py-[28px] md:py-[44px] lg:py-[56px]">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] lg:gap-[32px] xl:gap-[44px] items-center">
          {/* Left Column: Image Pane + Floating 3-Thumbnail Switcher */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 md:order-1 relative min-h-[380px] sm:min-h-[520px] md:min-h-[640px] lg:min-h-[720px] bg-surface overflow-hidden"
          >
          <AnimatePresence initial={false}>
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 will-change-[opacity,transform]"
            >
              <Image
                src={activeItem.mainImage}
                alt={activeItem.label}
                fill
                loading="lazy"
                quality={85}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          <div
            role="tablist"
            aria-label="Candle collection showcase"
            className="absolute bottom-[12px] left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:bottom-[20px] md:right-[20px] z-20 bg-white/85 p-[4px] md:p-[5px] flex flex-row md:flex-col gap-[4px] md:gap-[5px]"
          >
            {showcaseItems.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Preview ${item.label}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-[56px] h-[56px] md:w-[80px] md:h-[80px] overflow-hidden cursor-pointer transition-all duration-700 ease-out ${
                    isSelected ? "opacity-100 ring-1 ring-olive" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={item.mainImage}
                    alt={item.label}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column (Top on Mobile): Centered Heading + Medium Photo (Desktop/Tablet) + Quote + Link */}
        <div className="order-1 md:order-2 bg-creme py-[12px] md:py-[30px] px-[15px] flex flex-col items-center justify-center text-center">
          <div className="flex flex-col items-center justify-center gap-[16px] md:gap-[24px] lg:gap-[30px] w-full max-w-[460px]">
            <div className="relative w-full min-h-[64px] sm:min-h-[78px] lg:min-h-[96px]">
              <AnimatePresence initial={false}>
                <motion.h2
                  key={activeItem.id + "-heading"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-center font-serif text-[26px] sm:text-[32px] lg:text-[40px] font-normal leading-[1.2] text-ink"
                >
                  {activeItem.heading}
                </motion.h2>
              </AnimatePresence>
            </div>

            <div className="hidden md:block relative md:w-[300px] md:h-[370px] lg:w-[350px] lg:h-[430px] overflow-hidden bg-surface shrink-0">
              <AnimatePresence initial={false}>
                <motion.div
                  key={activeItem.id + "-secondary"}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.0, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 will-change-[opacity,transform]"
                >
                  <Image
                    src={activeItem.secondaryImage}
                    alt={`${activeItem.label} detail`}
                    fill
                    loading="lazy"
                    quality={80}
                    sizes="350px"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="w-full max-w-[365px] flex flex-col items-center gap-[20px]">
              <div className="hidden md:block relative w-full min-h-[96px] sm:min-h-[104px]">
                <AnimatePresence initial={false}>
                  <motion.p
                    key={activeItem.id + "-quote"}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex items-center justify-center font-sans text-[16px] sm:text-[18px] leading-[1.4] text-ink"
                  >
                    {activeItem.quote}
                  </motion.p>
                </AnimatePresence>
              </div>

              <Link
                href={activeItem.href}
                className="all-link font-sans font-medium text-[16px] text-ink leading-[1.2]"
              >
                Shop the collection
              </Link>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
