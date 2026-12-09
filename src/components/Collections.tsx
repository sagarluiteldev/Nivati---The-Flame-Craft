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

  const { scrollYProgress: squareProgress } = useScroll({
    target: bottomCollageRef,
    offset: ["start 85%", "end 45%"],
  });

  const springCfg = { stiffness: 65, damping: 24, mass: 0.7 };
  const topMainY = useSpring(useTransform(topProgress, [0, 1], [-12, 12]), springCfg);
  const floatingY = useSpring(useTransform(topProgress, [0, 1], [10, -10]), springCfg);
  const squareTrackX = useSpring(useTransform(squareProgress, [0, 1], ["0%", "100%"]), springCfg);
  const tallPhotoY = useSpring(useTransform(bottomProgress, [0, 1], [-14, 14]), springCfg);

  return (
    <section
      id="collections"
      className="py-[44px] md:py-[72px] lg:py-[90px] bg-creme overflow-hidden"
    >
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-[40px] md:gap-[68px] lg:gap-[88px]">
          {/* Top Grid: Collage Left (IMG_4148 placed to the right without overlap, hidden on mobile) + Centered Right Editorial Block */}
          <div
            ref={topCollageRef}
            className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-[24px] lg:gap-[32px] xl:gap-[44px] items-center"
          >
            <div className="order-2 lg:order-1 flex items-end gap-[16px] lg:gap-[20px] xl:gap-[24px]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex-1 min-w-0 aspect-[3/4] sm:aspect-[4/5] overflow-hidden bg-surface"
              >
                <motion.div
                  style={{ y: topMainY }}
                  className="absolute inset-x-0 -top-[20px] -bottom-[20px] will-change-transform"
                >
                  <Image
                    src="/images/IMG_4068.jpg"
                    alt="Empire pillar fluted soy wax candles burning softly on wood blocks"
                    fill
                    loading="lazy"
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-[50%_55%]"
                  />
                </motion.div>
              </motion.div>

              <motion.div
                style={{ y: floatingY }}
                className="hidden md:block w-[32%] lg:w-[33%] shrink-0 aspect-[4/5] will-change-transform"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full overflow-hidden bg-surface"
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
              </motion.div>
            </div>

            <div className="order-1 lg:order-2 w-full max-w-[570px] mx-auto flex flex-col items-center justify-center text-center gap-[16px] lg:gap-[20px]">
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

          {/* Bottom Grid: Statement + Desktop/Tablet Small Square (IMG_4101) Left | Tall Photo Right */}
          <div
            ref={bottomCollageRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-[24px] lg:gap-[32px] xl:gap-[44px] items-stretch"
          >
            <div className="flex flex-col justify-between items-start gap-[30px]">
              <div className="w-full max-w-[680px] lg:mt-[70px] xl:mt-[100px] lg:self-end text-center flex flex-col items-center gap-[20px]">
                <SplitHeading
                  as="h3"
                  text="From calming lavender to warm amber and woodland notes, find a candle that fits your space and your mood."
                  className="font-serif text-[26px] sm:text-[30px] lg:text-[40px] font-normal leading-[1.2] text-ink"
                />
              </div>

              <div className="hidden md:block w-full overflow-x-clip">
                <motion.div
                  style={{ x: squareTrackX }}
                  className="w-[calc(100%-190px)] lg:w-[calc(100%-240px)] xl:w-[calc(100%-260px)] will-change-transform"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-[190px] h-[190px] lg:w-[240px] lg:h-[240px] xl:w-[260px] xl:h-[260px] overflow-hidden bg-surface"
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
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[5/6] lg:min-h-[720px] w-full overflow-hidden bg-surface"
            >
              <motion.div
                style={{ y: tallPhotoY }}
                className="absolute inset-x-0 -top-[24px] -bottom-[24px] will-change-transform"
              >
                <Image
                  src="/images/Gemini_Generated_Image_l7umx8l7umx8l7um 2.jpg"
                  alt="Daisy jar scented candle glowing in sunlit studio"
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
