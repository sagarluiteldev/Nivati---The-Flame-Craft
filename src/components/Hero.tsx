"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import SplitHeading from "@/components/SplitHeading";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const rawRightY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const rightY = useSpring(rawRightY, { stiffness: 70, damping: 24, mass: 0.6 });

  return (
    <section ref={heroRef} className="relative w-full bg-white overflow-x-clip">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-[104px] sm:pt-[120px] lg:pt-[118px] pb-[20px] lg:pb-[32px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] lg:gap-[32px] xl:gap-[40px] items-center">
          {/* Left Column: Pure White, Square Photo (Desktop) + H1 + Simple Link */}
          <div className="bg-white flex flex-col items-center justify-center pt-[12px] pb-[4px] lg:py-[48px] gap-[24px] lg:gap-[34px]">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 1.06 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block w-[340px] h-[340px] relative overflow-hidden shrink-0"
            >
              <Image
                src="/images/IMG_4103.jpg"
                alt="Tree Jar Candle by Nivati"
                fill
                priority
                sizes="(max-width: 768px) 340px, 380px"
                quality={90}
                className="object-cover object-center"
              />
            </motion.div>

            <div className="w-full max-w-[540px] mx-auto flex flex-col items-center text-center gap-[16px] lg:gap-[20px]">
              <SplitHeading
                as="h1"
                immediate
                text="Premium scented candles crafted to match your mood."
                className="font-serif text-ink text-[30px] sm:text-[34px] lg:text-[44px] font-normal leading-[1.2] text-center"
              />

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-[14px] sm:text-[15px] leading-[1.55] text-ink/75 max-w-[440px]"
              >
                Hand poured soy and gel candles tailored with your choice of
                colors, calming fragrances, and custom keepsake details.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="pt-1"
              >
                <Link
                  href="/shop"
                  className="all-link font-sans font-medium text-[16px] text-ink leading-[1.2]"
                >
                  Shop the collection
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Edge-Aligned Tall Candle Photography with Smooth Scroll Parallax */}
          <div className="relative min-h-[380px] sm:min-h-[500px] lg:min-h-[680px] xl:min-h-[720px] w-full overflow-hidden">
            <motion.div
              style={{ y: rightY }}
              className="absolute inset-[-36px] will-change-transform"
            >
              <Image
                src="/images/hero-collection.jpg"
                alt="Collection of hand poured sculpted flower, concrete bowl, cocktail glass, and soy candles by Nivati"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                quality={90}
                className="object-cover object-center"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
