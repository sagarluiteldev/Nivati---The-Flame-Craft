"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import SplitHeading from "@/components/SplitHeading";

export default function Collections() {
  const topCollageRef = useRef<HTMLDivElement>(null);
  const bottomCollageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: topProgress } = useScroll({
    target: topCollageRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: bottomProgress } = useScroll({
    target: bottomCollageRef,
    offset: ["start end", "end start"],
  });

  const springCfg = { stiffness: 65, damping: 24, mass: 0.7 };
  const floatingY = useSpring(useTransform(topProgress, [0, 1], [32, -32]), springCfg);
  const smallSquareY = useSpring(useTransform(bottomProgress, [0, 1], [22, -22]), springCfg);
  const tallPhotoY = useSpring(useTransform(bottomProgress, [0, 1], [-24, 24]), springCfg);

  return (
    <section
      id="collections"
      className="py-[44px] md:py-[72px] lg:py-[90px] bg-creme overflow-hidden"
    >
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-[40px] md:gap-[68px] lg:gap-[88px]">
          {/* Top Grid: Overlapping Left Collage + Centered Right Editorial Block */}
          <div
            ref={topCollageRef}
            className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] lg:gap-[32px] xl:gap-[44px] items-center"
          >
            <div className="relative flex items-stretch justify-end pr-[24px] pb-[20px] md:pr-0 md:pb-0">
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 1.04 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full lg:mr-[100px] xl:mr-[140px] aspect-[10/11] overflow-hidden bg-surface"
              >
                <Image
                  src="/images/IMG_4545.jpg"
                  alt="Mix Flower Bouquet signature candle"
                  fill
                  loading="lazy"
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 26 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ y: floatingY }}
                className="block absolute right-0 bottom-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 w-[38%] h-[46%] md:w-[42%] md:h-[60%] overflow-hidden bg-surface will-change-transform shadow-sm border-2 border-creme md:border-0"
              >
                <Image
                  src="/images/IMG_4148.jpg"
                  alt="Acanthus pillar sculpted candle"
                  fill
                  loading="lazy"
                  quality={80}
                  sizes="320px"
                  className="object-cover object-center"
                />
              </motion.div>
            </div>

            <div className="w-full max-w-[570px] mx-auto flex flex-col items-center justify-center text-center gap-[16px] lg:gap-[20px]">
              <span className="font-sans text-[16px] text-ink leading-[1.2]">
                Curated Collection
              </span>

              <SplitHeading
                as="h2"
                text="Fresh out the studio new styles crafted every week"
                className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.2] text-ink"
              />

              <p className="font-sans text-[15px] sm:text-[16px] text-ink/85 leading-[1.4]">
                Discover new candle designs, comforting fragrances, and beautifully poured vessels created to bring warmth, character, and atmosphere into your home.
              </p>

              <Link
                href="/shop"
                className="all-link font-sans font-medium text-[16px] text-ink leading-[1.2]"
              >
                Shop the collection
              </Link>
            </div>
          </div>

          {/* Bottom Grid: Statement Top-Right + Small Square Bottom-Left | Tall Photo Right */}
          <div
            ref={bottomCollageRef}
            className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] lg:gap-[32px] xl:gap-[44px] items-stretch"
          >
            <div className="flex flex-col justify-between items-start gap-[30px]">
              <div className="w-full max-w-[680px] lg:mt-[70px] xl:mt-[100px] lg:self-end text-center flex flex-col items-center gap-[20px]">
                <SplitHeading
                  as="h3"
                  text="From calming lavender to warm amber and woodland notes, find a candle that fits your space and your mood."
                  className="font-serif text-[26px] sm:text-[32px] lg:text-[40px] font-normal leading-[1.2] text-ink"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                style={{ y: smallSquareY }}
                className="relative w-[170px] h-[170px] sm:w-[240px] sm:h-[240px] lg:w-[260px] lg:h-[260px] overflow-hidden bg-surface will-change-transform"
              >
                <Image
                  src="/images/IMG_4101.jpg"
                  alt="Sunflower sculpted candle"
                  fill
                  loading="lazy"
                  quality={80}
                  sizes="260px"
                  className="object-cover object-center"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 1.04 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[5/6] lg:min-h-[720px] w-full overflow-hidden bg-surface"
            >
              <motion.div
                style={{ y: tallPhotoY }}
                className="absolute inset-[-32px] will-change-transform"
              >
                <Image
                  src="/images/IMG_4332.jpg"
                  alt="Strawberry Jar handcrafted candle"
                  fill
                  loading="lazy"
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
