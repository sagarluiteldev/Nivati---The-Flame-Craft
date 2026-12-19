"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SplitHeading from "@/components/SplitHeading";

const feedItems = [
  { src: "/images/moon_candle_aura.jpg", alt: "Moon Candle", heightClass: "h-[150px]" },
  { src: "/images/IMG_4143.jpg", alt: "Rose Jar Candle", heightClass: "h-[150px]" },
  { src: "/images/IMG_4086.jpg", alt: "Rose Bowl Candle", heightClass: "h-[200px]" },
  { src: "/images/IMG_4136.jpg", alt: "Iced Latte Candle", heightClass: "h-[250px]" },
  { src: "/images/IMG_4084.jpg", alt: "Rose Bouquet Candle", heightClass: "h-[150px]" },
  { src: "/images/IMG_4101.jpg", alt: "Sunflower Candle", heightClass: "h-[150px]" },
  { src: "/images/IMG_4545.jpg", alt: "Mix Flower Bouquet", heightClass: "h-[200px]" },
  { src: "/images/IMG_4067.jpg", alt: "Concrete Nest Candle", heightClass: "h-[250px]" },
  { src: "/images/IMG_4327.jpg", alt: "Strawberry Iced Matcha Candle", heightClass: "h-[150px]" },
  { src: "/images/IMG_4148.jpg", alt: "Acanthus Pillar Candle", heightClass: "h-[150px]" },
  { src: "/images/IMG_4332.jpg", alt: "Strawberry Jar Candle", heightClass: "h-[200px]" },
  { src: "/images/kit-full-set.jpg", alt: "Candle Making Kit", heightClass: "h-[250px]" },
];

export default function InstagramMarquee() {
  return (
    <section className="pt-[20px] pb-[60px] md:pb-[80px] bg-creme overflow-x-clip">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 mb-[30px] lg:mb-[40px] flex flex-col items-center text-center gap-[16px] lg:gap-[20px]">
        <span className="font-sans text-[16px] text-ink leading-[1.2]">
          Instagram Feed
        </span>
        <a
          href="https://www.instagram.com/nivati01?avpt=MWRremlkeWU2dndwcg=="
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-olive transition-colors"
        >
          <SplitHeading
            as="h2"
            text="@nivati01"
            className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.2] text-ink"
          />
        </a>
      </div>

      {/* Bottom-Aligned Staggered Skyline Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="marquee-group overflow-hidden"
      >
        <div
          className="animate-marquee items-end"
          style={{ "--marquee-duration": "42s" } as React.CSSProperties}
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? "true" : undefined}
              className="flex items-end gap-[16px] px-[8px] shrink-0"
            >
              {feedItems.map((item, idx) => (
                <a
                  key={`${dup}-${idx}`}
                  href="https://www.instagram.com/nivati01?avpt=MWRremlkeWU2dndwcg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={dup === 1 ? -1 : undefined}
                  className={`relative w-[124px] sm:w-[150px] ${item.heightClass} shrink-0 overflow-hidden bg-surface block`}
                >
                  <Image
                    src={item.src}
                    alt={dup === 0 ? item.alt : ""}
                    width={150}
                    height={250}
                    loading="lazy"
                    quality={75}
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </a>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
