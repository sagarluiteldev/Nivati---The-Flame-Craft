"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export default function Workshops() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawScale = useTransform(scrollYProgress, [0, 1], [1, 1.035]);
  const scrollScale = useSpring(rawScale, { stiffness: 70, damping: 24, mass: 0.6 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (video.paused) {
      void video.play().catch(() => {});
    }
  }, []);

  return (
    <section id="workshops" className="bg-white">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <motion.div
          ref={containerRef}
          initial={prefersReducedMotion ? false : { opacity: 0.85 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-[220px] min-[420px]:h-[250px] sm:h-auto sm:aspect-[2.6/1] lg:aspect-[2.95/1] overflow-hidden bg-white"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { scale: scrollScale }}
            className="w-full h-full origin-bottom will-change-transform"
          >
            <video
              ref={videoRef}
              src="/videos/Nivati%20web.mp4?v=2"
              poster="/images/video-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Nivati hand poured candle studio showcase"
              className="w-full h-full object-cover object-[47.6%_100%] origin-bottom scale-[1.45] sm:scale-[1.16] sm:translate-x-[2.4%] lg:scale-[1.07] lg:translate-x-[2.4%]"
            />
          </motion.div>
        </motion.div>

        <div className="pt-[16px] sm:pt-[20px] flex justify-center">
          <Link
            href="/workshops"
            className="all-link font-sans font-medium text-[15px] sm:text-[16px] text-ink leading-[1.2]"
          >
            Explore Candle Making Workshops
          </Link>
        </div>
      </div>
    </section>
  );
}
