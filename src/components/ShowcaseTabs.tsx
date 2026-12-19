"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import SplitHeading from "@/components/SplitHeading";

export default function ShowcaseTabs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const mainImageY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const detailImageY = useTransform(scrollYProgress, [0, 1], [10, -10]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-creme overflow-hidden py-[28px] md:py-[44px] lg:py-[56px]"
    >
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] lg:gap-[32px] xl:gap-[44px] items-center">
          {/* Left Column: Craft Your Own Candles Main Photo with Scroll Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 md:order-1 relative min-h-[380px] sm:min-h-[520px] md:min-h-[640px] lg:min-h-[720px] bg-surface overflow-hidden"
          >
            <motion.div
              style={{ y: mainImageY }}
              className="absolute inset-x-0 -top-[20px] -bottom-[20px] will-change-transform"
            >
              <Image
                src="/images/kit-full-set.jpg"
                alt="DIY Candle Making Kit by Nivati"
                fill
                loading="lazy"
                quality={85}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>

          {/* Right Column (Top on Mobile): Heading + Detail Image (Desktop/Tablet) + Description + Link */}
          <div className="order-1 md:order-2 bg-creme py-[12px] md:py-[30px] px-[15px] flex flex-col items-center justify-center text-center">
            <div className="flex flex-col items-center justify-center gap-[16px] md:gap-[24px] lg:gap-[30px] w-full max-w-[460px]">
              <SplitHeading
                as="h2"
                text="Craft Your Own Candles at Home"
                className="font-serif text-[26px] sm:text-[32px] lg:text-[40px] font-normal leading-[1.2] text-ink"
              />

              <motion.div
                style={{ y: detailImageY }}
                className="hidden md:block relative md:w-[300px] md:h-[370px] lg:w-[350px] lg:h-[430px] overflow-hidden bg-surface shrink-0 will-change-transform"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <Image
                    src="/images/kit-basic-set.jpg"
                    alt="DIY Making Kits detail"
                    width={350}
                    height={430}
                    loading="lazy"
                    quality={85}
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[365px] flex flex-col items-center gap-[20px]"
              >
                <p className="hidden md:block font-sans text-[16px] sm:text-[18px] leading-[1.4] text-ink">
                  &ldquo;Everything you need in one curated box, from wax and wicks to moulds and fragrance oils, to pour your own sanctuary.&rdquo;
                </p>

                <Link
                  href="/shop?category=Candle%20Making%20Kit"
                  className="btn-mesh inline-flex items-center justify-center px-[26px] py-[14px] font-sans font-medium text-[15px] sm:text-[16px] leading-[1.2]"
                >
                  Shop the collection
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
