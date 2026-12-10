"use client";

import { motion } from "framer-motion";

interface SplitHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export default function SplitHeading({
  text,
  as = "h2",
  className = "",
  immediate = false,
  delay = 0,
}: SplitHeadingProps) {
  const words = text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.025,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.72,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, amount: 0.1 } })}
      className={className}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <motion.span
            variants={wordVariants}
            className="inline-block will-change-transform"
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? " " : ""}
        </span>
      ))}
    </MotionTag>
  );
}
