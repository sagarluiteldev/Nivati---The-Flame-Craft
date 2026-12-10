"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { TemplateStarIcon } from "@/components/Icons";
import SplitHeading from "@/components/SplitHeading";

const candleMarqueeItems = [
  {
    src: "/images/marquee/daisy-wine.png",
    alt: "Daisy Wine Candle",
    href: "/shop/daisy-wine",
  },
  {
    src: "/images/marquee/rose-jar.png",
    alt: "Rose Jar Candle",
    href: "/shop/rose-jar-candle",
  },
  {
    src: "/images/marquee/concrete-grid.png",
    alt: "Grid Concrete Jar Candle",
    href: "/shop/concrete-grid-jar",
  },
  {
    src: "/images/marquee/iced-latte.png",
    alt: "Iced Latte Gel & Soy Candle",
    href: "/shop/iced-latte",
  },
  {
    src: "/images/marquee/concrete-three-layers.png",
    alt: "Three Layers Concrete Jar Candle",
    href: "/shop/concrete-three-layers",
  },
  {
    src: "/images/marquee/rose-bowl.png",
    alt: "Rose Bowl Concrete Candle",
    href: "/shop/rose-bowl-candle",
  },
  {
    src: "/images/marquee/strawberry-matcha.png",
    alt: "Strawberry Iced Matcha Candle",
    href: "/shop/iced-strawberry",
  },
  {
    src: "/images/marquee/sunflower-lid-jar.png",
    alt: "Sunflower Jar with Lid Candle",
    href: "/shop/sunflower-jar-with-lid",
  },
  {
    src: "/images/marquee/rose-bouquet.png",
    alt: "Rose Bouquet Candle",
    href: "/shop/rose-bouquet-signature",
  },
  {
    src: "/images/marquee/sunflower-mould.png",
    alt: "Sunflower Sculpted Candle",
    href: "/shop/sunflower",
  },
];

export default function QuoteMarquee() {
  return (
    <section className="py-[40px] md:py-[72px] lg:py-[90px] bg-creme overflow-hidden">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.58fr] gap-[24px] lg:gap-[32px] xl:gap-[40px] items-stretch">
          {/* Left Column on Desktop (contents on Mobile so Quote moves below Customer Favorites) */}
          <div className="contents lg:flex lg:flex-col lg:justify-center lg:gap-[50px] xl:gap-[80px] lg:overflow-hidden">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="order-3 lg:order-1 w-full max-w-[492px] mx-auto text-center font-sans font-medium text-[18px] sm:text-[24px] leading-[1.3] sm:leading-[1.2] text-ink px-1"
            >
              &ldquo;Many candles smell great when lit, but our candle delivers ambiance, comfort, and lasting memories.&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 lg:order-2 marquee-group overflow-hidden py-1 sm:py-2"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.35) 5%, black 12%, black 88%, rgba(0, 0, 0, 0.35) 95%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.35) 5%, black 12%, black 88%, rgba(0, 0, 0, 0.35) 95%, transparent 100%)",
              }}
            >
              <div
                className="animate-marquee items-center"
                style={{ "--marquee-duration": "36s" } as React.CSSProperties}
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1 ? "true" : undefined}
                    className="flex items-center gap-[32px] sm:gap-[44px] lg:gap-[72px] px-[16px] sm:px-[22px] lg:px-[36px] shrink-0"
                  >
                    {candleMarqueeItems.map((item, idx) => (
                      <Link
                        key={`${dup}-${idx}`}
                        href={item.href}
                        tabIndex={dup === 1 ? -1 : undefined}
                        title={item.alt}
                        className="relative w-[70px] h-[70px] sm:w-[96px] sm:h-[96px] shrink-0 block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110"
                      >
                        <Image
                          src={item.src}
                          alt={dup === 0 ? item.alt : ""}
                          width={96}
                          height={96}
                          className="w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(31,40,20,0.08)]"
                        />
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Matte Primary Green Customer Favorites Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.85, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-none bg-olive text-white w-full lg:max-w-[528px] xl:max-w-[560px] lg:justify-self-end py-[32px] sm:py-[40px] lg:py-[52px] px-[20px] lg:px-[60px] flex flex-col items-center justify-center text-center gap-[20px] sm:gap-[26px] lg:gap-[30px]"
          >
            <SplitHeading
              as="h2"
              text="Customer Favorites"
              className="font-serif text-[28px] sm:text-[32px] lg:text-[40px] font-normal leading-[1.2] text-white"
            />

            <div className="flex items-center justify-center gap-[8px]" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TemplateStarIcon className="w-[20px] h-[20px] text-white" />
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
