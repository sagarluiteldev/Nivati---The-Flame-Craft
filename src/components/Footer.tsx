"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FacebookSquircleIcon,
  InstagramSquircleIcon,
  TikTokSquircleIcon,
} from "@/components/Icons";

const WORDMARK_LETTERS = ["N", "I", "V", "A", "T", "I"];

const wordmarkContainerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

const letterVariants = (index: number) => ({
  hidden: {
    opacity: 1,
    y: index % 2 === 0 ? "-115%" : "115%",
  },
  visible: {
    opacity: 1,
    y: "0%",
    transition: {
      duration: 0.95,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
});

const candleVariants = (delay: number) => ({
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
});

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const watermarkRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: watermarkRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const y2 = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const y4 = useTransform(scrollYProgress, [0, 1], [22, -22]);

  const r1 = useTransform(scrollYProgress, [0, 1], [-17, -13]);
  const r2 = useTransform(scrollYProgress, [0, 1], [10, 14]);
  const r3 = useTransform(scrollYProgress, [0, 1], [-12, -8]);
  const r4 = useTransform(scrollYProgress, [0, 1], [16, 20]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-olive text-white pt-[44px] lg:pt-[70px] overflow-x-clip">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-[24px] lg:gap-[40px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px] lg:gap-[40px]">
            {/* Left: Studio Summary & Socials */}
            <div className="w-full max-w-[460px] flex flex-col items-start gap-[24px]">
              <p className="text-creme/90 font-sans text-[15px] sm:text-[16px] leading-[1.6]">
                Hand poured soy and gel candles crafted in small batches in Pokhara, thoughtfully designed to bring warmth and calm to everyday living.
              </p>

              <div className="flex flex-col items-start gap-[16px]">
                <h3 className="font-serif text-[18px] leading-[1.2] text-white">
                  Follow Us
                </h3>
                <div className="flex items-center gap-[16px]">
                  <a
                    href="https://www.facebook.com/share/1AAvZH3UtR/?mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-[26px] h-[26px] text-white hover:opacity-80 transition-opacity flex items-center justify-center"
                  >
                    <FacebookSquircleIcon className="w-full h-full" />
                  </a>
                  <a
                    href="https://www.instagram.com/nivati01?avpt=MWRremlkeWU2dndwcg=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-[26px] h-[26px] text-white hover:opacity-80 transition-opacity flex items-center justify-center"
                  >
                    <InstagramSquircleIcon className="w-full h-full" />
                  </a>
                  <a
                    href="https://www.tiktok.com/@nivati01?_r=1&_t=ZS-9C4JfO5LXoD"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="w-[26px] h-[26px] text-white hover:opacity-80 transition-opacity flex items-center justify-center"
                  >
                    <TikTokSquircleIcon className="w-full h-full" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Clean 3-Column Link Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-[24px] sm:gap-[20px]">
              <div className="flex flex-col items-start gap-[16px] lg:gap-[20px]">
                <h3 className="font-serif text-[18px] leading-[1.2] text-white">
                  Quick Link
                </h3>
                <div className="flex flex-col items-start gap-[10px] text-[15px] sm:text-[16px]">
                  <Link href="/shop" className="link-sliding-line text-creme py-0.5">
                    Products
                  </Link>
                  <Link href="/about" className="link-sliding-line text-creme py-0.5">
                    About
                  </Link>
                  <Link href="/workshops" className="link-sliding-line text-creme py-0.5">
                    Workshops
                  </Link>
                  <Link href="/#faq" className="link-sliding-line text-creme py-0.5">
                    FAQs
                  </Link>
                  <Link href="/wholesale" className="link-sliding-line text-creme py-0.5">
                    Wholesale
                  </Link>
                </div>
              </div>

              <div className="flex flex-col items-start gap-[16px] lg:gap-[20px]">
                <h3 className="font-serif text-[18px] leading-[1.2] text-white">
                  Collections
                </h3>
                <div className="flex flex-col items-start gap-[10px] text-[15px] sm:text-[16px]">
                  <Link
                    href="/shop?category=Signature%20Candles"
                    className="link-sliding-line text-creme py-0.5"
                  >
                    Signature Candles
                  </Link>
                  <Link
                    href="/shop?category=Concrete%20Jar%20Candles"
                    className="link-sliding-line text-creme py-0.5"
                  >
                    Concrete Jars
                  </Link>
                  <Link
                    href="/shop?category=Gel%26Soy%20Jar"
                    className="link-sliding-line text-creme py-0.5"
                  >
                    Gel &amp; Soy Blends
                  </Link>
                  <Link
                    href="/shop?category=Candle%20Making%20Kit"
                    className="link-sliding-line text-creme py-0.5"
                  >
                    DIY Kits
                  </Link>
                  <Link
                    href="/shop?category=Candle%20Making%20Materials"
                    className="link-sliding-line text-creme py-0.5"
                  >
                    Raw Materials
                  </Link>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 grid grid-cols-2 gap-[24px] sm:flex sm:flex-col sm:items-start sm:gap-[24px] lg:gap-[28px]">
                <div className="flex flex-col items-start gap-[16px] lg:gap-[20px] min-w-0">
                  <h3 className="font-serif text-[18px] leading-[1.2] text-white">
                    Policy
                  </h3>
                  <div className="flex flex-col items-start gap-[10px] text-[15px] sm:text-[16px]">
                    <Link href="/privacy" className="link-sliding-line text-creme py-0.5">
                      Privacy Policy
                    </Link>
                    <Link href="/terms" className="link-sliding-line text-creme py-0.5">
                      Terms and Conditions
                    </Link>
                    <Link href="/shipping-policy" className="link-sliding-line text-creme py-0.5">
                      Shipping Policy
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(new Event("nivati:open-cookie-settings"))
                      }
                      className="link-sliding-line text-creme py-0.5 cursor-pointer text-left"
                    >
                      Cookie Preferences
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-[16px] lg:gap-[20px] min-w-0">
                  <h3 className="font-serif text-[18px] leading-[1.2] text-white">
                    Contact
                  </h3>
                  <div className="flex flex-col items-start gap-[10px] text-[14px] sm:text-[16px] max-w-full">
                    <a
                      href="mailto:nivaticandles@gmail.com"
                      className="link-sliding-line text-creme py-0.5 break-all"
                    >
                      nivaticandles@gmail.com
                    </a>
                    <a href="tel:+9779842003249" className="link-sliding-line text-creme py-0.5">
                      +977 9842003249
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Large Brand Wordmark with Overlapping Parallax Candle Cutouts */}
          <div
            ref={watermarkRef}
            aria-hidden="true"
            className="relative w-full py-[64px] sm:py-[76px] md:py-[88px] lg:py-[104px] flex items-center justify-center select-none"
          >
            <motion.div
              initial={prefersReducedMotion ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="relative inline-block"
            >
              <motion.p
                variants={wordmarkContainerVariants}
                className="text-[16.2vw] sm:text-[15.6vw] md:text-[15vw] lg:text-[14.4vw] xl:text-[13.8vw] font-sans font-semibold text-white uppercase leading-none flex justify-center"
              >
                {WORDMARK_LETTERS.map((char, index) => (
                  <span
                    key={`${char}-${index}`}
                    className="inline-flex overflow-hidden py-[0.06em] -my-[0.06em] mr-[0.16em] last:mr-0"
                  >
                    <motion.span
                      variants={letterVariants(index)}
                      className="inline-block will-change-transform"
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
              </motion.p>

              {/* Left Overlapping Candle (overlapping N) */}
              <div className="absolute top-1/2 left-0 -translate-x-[78%] md:-translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: y1, rotate: r1 }}
                  className="will-change-transform"
                >
                  <motion.div
                    variants={candleVariants(0.1)}
                    className="w-[12.5vw] h-[12.5vw] sm:w-[13.5vw] sm:h-[13.5vw] md:w-28 md:h-28 lg:w-40 lg:h-40 xl:w-48 xl:h-48 rotate-[-15deg] relative"
                  >
                    <Image
                      src="/images/footer_1.png"
                      alt=""
                      width={224}
                      height={224}
                      loading="lazy"
                      className="w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(12,20,13,0.45)]"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Top Overlapping Candle (overlapping V/A) */}
              <div className="absolute top-0 left-[38%] -translate-x-1/2 -translate-y-[92%] md:-translate-y-[42%] z-20 pointer-events-none">
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: y2, rotate: r2 }}
                  className="will-change-transform"
                >
                  <motion.div
                    variants={candleVariants(0.22)}
                    className="w-[11.5vw] h-[11.5vw] sm:w-[12vw] sm:h-[12vw] md:w-24 md:h-24 lg:w-32 lg:h-32 xl:w-44 xl:h-44 rotate-12 relative"
                  >
                    <Image
                      src="/images/footer_2.png"
                      alt=""
                      width={192}
                      height={192}
                      loading="lazy"
                      className="w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(12,20,13,0.45)]"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Bottom Overlapping Candle (overlapping A/T) */}
              <div className="absolute bottom-0 left-[62%] -translate-x-1/2 translate-y-[92%] md:translate-y-[42%] z-20 pointer-events-none">
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: y3, rotate: r3 }}
                  className="will-change-transform"
                >
                  <motion.div
                    variants={candleVariants(0.32)}
                    className="w-[11.5vw] h-[11.5vw] sm:w-[12vw] sm:h-[12vw] md:w-24 md:h-24 lg:w-32 lg:h-32 xl:w-44 xl:h-44 rotate-[-10deg] relative"
                  >
                    <Image
                      src="/images/footer_3.png"
                      alt=""
                      width={192}
                      height={192}
                      loading="lazy"
                      className="w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(12,20,13,0.45)]"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Right Overlapping Candle (overlapping final I) */}
              <div className="absolute top-1/2 right-0 translate-x-[94%] md:translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: y4, rotate: r4 }}
                  className="will-change-transform"
                >
                  <motion.div
                    variants={candleVariants(0.44)}
                    className="w-[12.5vw] h-[12.5vw] sm:w-[13.5vw] sm:h-[13.5vw] md:w-28 md:h-28 lg:w-40 lg:h-40 xl:w-48 xl:h-48 rotate-18 relative"
                  >
                    <Image
                      src="/images/footer_4.png"
                      alt=""
                      width={224}
                      height={224}
                      loading="lazy"
                      className="w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(12,20,13,0.45)]"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Copyright Bar with Go to Top Button */}
          <div className="py-[18px] sm:py-[20px] border-t border-creme/15 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-[12px] sm:gap-[16px] text-[14px] sm:text-[16px] font-medium text-creme">
            <p>
              Copyright {new Date().getFullYear()}, Nivati, The Flame Craft. All rights reserved.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top of page"
              className="link-sliding-line inline-flex items-center gap-[8px] font-sans text-[14px] sm:text-[16px] font-medium text-creme cursor-pointer"
            >
              <span>Go to Top</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
