"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import SplitHeading from "@/components/SplitHeading";

const detailThumbnails = [
  {
    src: "/images/IMG_4644.jpg",
    alt: "Heart Delight gel and soy candle by Nivati",
  },
  {
    src: "/images/IMG_4078.jpg",
    alt: "Dried flower botanical jar candle",
  },
  {
    src: "/images/IMG_4075.jpg",
    alt: "Starfish concrete jar candle crafted by Nivati",
  },
];

export default function AboutSection() {
  const photoRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (video.paused) {
      void video.play().catch(() => {});
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <section id="about" className="bg-creme">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] lg:gap-[32px] xl:gap-[44px] items-center">
          {/* Left Column: 3:4 Looping Candle Video with Fluid Reveal & Parallax */}
          <motion.div
            ref={photoRef}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[3/4] w-full max-w-[440px] lg:max-w-[500px] xl:max-w-[540px] mx-auto overflow-hidden bg-surface"
          >
            <motion.div
              style={{ y: parallaxY }}
              className="absolute inset-x-0 -top-[20px] -bottom-[20px] will-change-transform"
            >
              <video
                ref={videoRef}
                src="/videos/Burning%20candle.mp4"
                poster="/images/about-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Glowing Nivati candle in a handcrafted concrete bowl"
                className="w-full h-full object-cover object-center"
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
              href="/about"
              className="btn-mesh inline-flex items-center justify-center px-[26px] py-[14px] font-sans font-medium text-[15px] sm:text-[16px] leading-[1.2]"
            >
              More About Us
            </Link>

            <div className="grid grid-cols-3 gap-[10px] sm:flex sm:items-center sm:justify-center sm:gap-[30px] w-full pt-2">
              {detailThumbnails.map((thumb, idx) => (
                <motion.div
                  key={thumb.src}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative aspect-[3/4] w-full sm:w-[150px] sm:h-[195px] overflow-hidden bg-surface shrink-0"
                >
                  <Image
                    src={thumb.src}
                    alt={thumb.alt}
                    width={150}
                    height={195}
                    loading="lazy"
                    quality={80}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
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
