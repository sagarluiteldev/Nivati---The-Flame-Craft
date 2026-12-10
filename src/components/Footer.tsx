"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FacebookSquircleIcon,
  InstagramSquircleIcon,
  TikTokSquircleIcon,
} from "@/components/Icons";

const WORDMARK_LETTERS = "NIVATI".split("");

const wordmarkContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.05,
    },
  },
};

const wordmarkLetterVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-olive text-white pt-[44px] lg:pt-[70px] overflow-x-clip">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-[32px] lg:gap-[56px]">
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

            {/* Right: Clean 3-Column Link Grid (Zero Account, Blog, Password Protected, or 404 Links) */}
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

              <div className="flex flex-col items-start gap-[16px] lg:gap-[20px] col-span-2 sm:col-span-1">
                <h3 className="font-serif text-[18px] leading-[1.2] text-white">
                  Policy &amp; Contact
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
                  <a href="tel:+9779842003249" className="link-sliding-line text-creme py-0.5">
                    +977 9842003249
                  </a>
                  <a
                    href="mailto:nivaticandles@gmail.com"
                    className="link-sliding-line text-creme py-0.5 break-all"
                  >
                    nivaticandles@gmail.com
                  </a>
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
            </div>
          </div>

          {/* Full-Width All-Caps Sans Brand Wordmark Matching Website Font */}
          <div className="w-full overflow-hidden pt-2 pb-1">
            {prefersReducedMotion ? (
              <p
                aria-hidden="true"
                className="font-sans font-semibold uppercase text-white leading-[0.84] text-center tracking-[-0.02em] select-none w-full text-[22vw] sm:text-[21vw] lg:text-[20vw]"
              >
                NIVATI
              </p>
            ) : (
              <motion.p
                variants={wordmarkContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                aria-hidden="true"
                className="font-sans font-semibold uppercase text-white leading-[0.84] text-center tracking-[-0.02em] select-none w-full text-[22vw] sm:text-[21vw] lg:text-[20vw]"
              >
                {WORDMARK_LETTERS.map((letter, idx) => (
                  <motion.span
                    key={`${letter}-${idx}`}
                    variants={wordmarkLetterVariants}
                    className="inline-block will-change-transform"
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.p>
            )}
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
