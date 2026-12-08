"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import SplitHeading from "@/components/SplitHeading";

const detailThumbnails = [
  {
    src: "/images/process_sourced.png",
    alt: "Ethically sourced natural soy wax and oils",
  },
  {
    src: "/images/IMG_4078.jpg",
    alt: "Dried flower botanical jar candle",
  },
  {
    src: "/images/IMG_4084.jpg",
    alt: "Rose bouquet handcrafted soy candle",
  },
];

export default function AboutSection() {
  const photoRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const parallaxY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.6 });

  return (
    <section id="about" className="bg-creme">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] lg:gap-[32px] xl:gap-[44px] items-center">
          {/* Left Column: Full-Square Lifestyle Photo with Fluid Reveal & Parallax */}
          <motion.div
            ref={photoRef}
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square w-full overflow-hidden bg-surface"
          >
            <motion.div
              style={{ y: parallaxY }}
              className="absolute inset-[-36px] will-change-transform"
            >
              <Image
                src="/images/process_making_new.jpg"
                alt="Artisan pouring Nivati scented soy wax candle"
                fill
                loading="lazy"
                quality={85}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Centered Tag + Serif Heading + Link + 3 Small Thumbnails */}
          <div className="w-full max-w-[550px] mx-auto py-[24px] sm:py-[30px] lg:py-0 px-[6px] sm:px-[10px] flex flex-col items-center text-center justify-center gap-[20px] sm:gap-[24px] lg:gap-[30px]">
            <span className="font-sans text-[16px] text-ink leading-[1.2]">
              About Us
            </span>

            <SplitHeading
              as="h2"
              text="Nivati creates thoughtfully poured candles that turn everyday spaces into warm, inviting rituals."
              className="font-serif text-[26px] sm:text-[32px] lg:text-[40px] font-normal leading-[1.2] text-ink text-center"
            />

            <Link
              href="/shop"
              className="all-link font-sans font-medium text-[16px] text-ink leading-[1.2]"
            >
              More About Us
            </Link>

            <div className="grid grid-cols-3 gap-[10px] sm:flex sm:items-center sm:justify-center sm:gap-[30px] w-full pt-2">
              {detailThumbnails.map((thumb, idx) => (
                <motion.div
                  key={thumb.src}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative aspect-[3/4] w-full sm:w-[150px] sm:h-[195px] overflow-hidden bg-surface shrink-0"
                >
                  <Image
                    src={thumb.src}
                    alt={thumb.alt}
                    fill
                    loading="lazy"
                    quality={80}
                    sizes="150px"
                    className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
