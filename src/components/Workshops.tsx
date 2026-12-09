"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function Workshops() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [-16, 16]);
  const parallaxY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.6 });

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
          initial={{ opacity: 0.85 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-[240px] min-[420px]:h-[280px] sm:h-[420px] lg:h-[520px] overflow-hidden bg-white"
        >
          <motion.div
            style={{ y: parallaxY }}
            className="absolute inset-x-0 -top-[20px] -bottom-[20px] will-change-transform"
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
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
