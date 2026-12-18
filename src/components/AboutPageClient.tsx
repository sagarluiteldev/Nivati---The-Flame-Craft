"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import SplitHeading from "@/components/SplitHeading";

const galleryCandles = [
  {
    title: "Rose Jar Candle",
    subtitle: "Marbled soy wax & sculpted bloom",
    image: "/images/IMG_4143.jpg",
    href: "/shop/rose-jar-candle",
  },
  {
    title: "Concrete Nest Candle",
    subtitle: "Handcrafted bowl with custom floral wax",
    image: "/images/IMG_4067.jpg",
    href: "/shop/big-bowl-nest-candle",
  },
  {
    title: "Iced Latte Candle",
    subtitle: "Swirled soy and crystal clear gel blend",
    image: "/images/IMG_4136.jpg",
    href: "/shop/iced-latte",
  },
  {
    title: "Empire Pillar Candles",
    subtitle: "Fluted pastel pillars poured in small batches",
    image: "/images/IMG_4068.jpg",
    href: "/shop/empire-pillar-candle",
  },
  {
    title: "Tree Jar Candle",
    subtitle: "Sculpted evergreen layered soy wax",
    image: "/images/IMG_4103.jpg",
    href: "/shop/tree-jar-candle",
  },
  {
    title: "Heart Delight",
    subtitle: "Dual layer gel and soy romance jar",
    image: "/images/IMG_4644.jpg",
    href: "/shop/heart-delight",
  },
];

const values = [
  {
    title: "Crafted for Everyone",
    description:
      "We started Nivati so thoughtfully scented handmade candles feel approachable in price and effortless to enjoy every day across Nepal.",
  },
  {
    title: "Customized to Your Moment",
    description:
      "Pick your jar color, choose from eighteen calming fragrances, and add a custom name or hidden message tucked inside the wax.",
  },
  {
    title: "Natural Soy & Gel Blends",
    description:
      "Every candle is hand poured in Pokhara with clean burning cotton wicks, natural soy wax, crystal clear gel blends, and reusable vessels.",
  },
];

export default function AboutPageClient() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. Short Story Hero */}
      <section className="w-full bg-white pt-[104px] sm:pt-[120px] lg:pt-[132px] pb-[48px] md:pb-[72px] lg:pb-[88px]">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[40px] items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-[18px] sm:gap-[22px]">
              <span className="font-sans text-[13px] sm:text-[14px] uppercase tracking-[0.18em] text-olive font-medium">
                Our Story · Pokhara, Nepal
              </span>

              <SplitHeading
                as="h1"
                immediate
                text="Born to bring handmade scented candles within reach for everyone."
                className="font-serif text-[32px] sm:text-[40px] lg:text-[48px] font-normal leading-[1.16] text-ink"
              />

              <p className="font-sans text-[15px] sm:text-[17px] leading-[1.68] text-ink/85 max-w-[560px]">
                For a long time, finding a truly soothing, well crafted scented
                candle in Nepal felt unexpectedly difficult. Choices were scarce,
                fragrances felt generic, and imported jars often came at steep
                prices that turned a simple evening ritual into a rare luxury.
                Nivati was born out of a quiet wish to change that, starting with
                a simple idea to bring handmade, thoughtfully scented, and
                customized candles within reach for everyone.
              </p>

              <p className="font-sans text-[15px] sm:text-[16px] leading-[1.68] text-ink/80 max-w-[560px]">
                What began as late evening wax experiments in Pokhara soon grew
                into a dedicated candle studio built around warmth, artistry, and
                personal touch. Today, every piece is hand poured in small
                batches using natural soy wax and crystal clear gel blends,
                finished in concrete bowls, sculpted florals, or glass tumblers
                tailored with your favorite colors, eighteen signature scents,
                and hidden messages meant to make ordinary moments feel special.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-[14px] sm:gap-[24px] w-full sm:w-auto pt-1">
                <Link
                  href="/shop"
                  className="btn-mesh px-[26px] py-[14px] text-[15px] font-sans font-medium text-center"
                >
                  Shop All Candles
                </Link>
                <Link
                  href="/workshops"
                  className="btn-mesh inline-flex items-center justify-center px-[26px] py-[14px] text-[15px] font-sans font-medium leading-[1.2] text-center"
                >
                  Explore Workshops
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-[12px] sm:gap-[16px] items-center">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-7 relative aspect-[3/4] w-full overflow-hidden bg-surface"
              >
                <Image
                  src="/images/IMG_4143.jpg"
                  alt="Nivati Rose Jar Candle resting on marble beside dried eucalyptus"
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 1024px) 58vw, 30vw"
                  className="object-cover object-center"
                />
              </motion.div>

              <div className="col-span-5 flex flex-col gap-[12px] sm:gap-[16px]">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative aspect-square w-full overflow-hidden bg-surface"
                >
                  <Image
                    src="/images/IMG_4067.jpg"
                    alt="Nivati concrete bowl candle with sculpted pastel floral wax blooms"
                    fill
                    priority
                    quality={85}
                    sizes="(max-width: 1024px) 42vw, 22vw"
                    className="object-cover object-center"
                  />
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative aspect-[4/5] w-full overflow-hidden bg-surface"
                >
                  <Image
                    src="/images/IMG_4136.jpg"
                    alt="Nivati Iced Latte gel and soy wax candle with coffee beans"
                    fill
                    loading="lazy"
                    quality={85}
                    sizes="(max-width: 1024px) 42vw, 22vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Values */}
      <section className="w-full bg-surface py-[48px] md:py-[68px]">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] lg:gap-[28px]">
            {values.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-black/10 p-[24px] sm:p-[28px] flex flex-col gap-[10px]"
              >
                <h2 className="font-serif text-[21px] sm:text-[23px] font-normal text-ink leading-[1.25]">
                  {item.title}
                </h2>
                <p className="font-sans text-[14px] sm:text-[15px] leading-[1.6] text-ink/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Candle Gallery from the Shop */}
      <section className="w-full bg-creme py-[48px] md:py-[72px] lg:py-[90px]">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px] mb-[28px] lg:mb-[40px]">
            <div className="flex flex-col items-start gap-[10px]">
              <span className="font-sans text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-olive font-medium">
                From Our Studio &amp; Shop
              </span>
              <SplitHeading
                as="h2"
                text="Candles made to warm your everyday spaces"
                className="font-serif text-[26px] sm:text-[32px] lg:text-[38px] font-normal leading-[1.2] text-ink"
              />
            </div>

            <Link
              href="/shop"
              className="btn-mesh inline-flex items-center justify-center self-start sm:self-auto px-[26px] py-[14px] font-sans font-medium text-[15px] leading-[1.2] shrink-0"
            >
              View Full Collection
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-[14px] sm:gap-[22px] lg:gap-[28px]">
            {galleryCandles.map((candle, idx) => (
              <motion.div
                key={candle.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link href={candle.href} className="group block">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                    <Image
                      src={candle.image}
                      alt={candle.title}
                      fill
                      loading="lazy"
                      quality={85}
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-[12px] flex flex-col gap-[4px]">
                    <h3 className="font-serif text-[17px] sm:text-[20px] font-normal text-ink leading-[1.2] group-hover:text-olive transition-colors">
                      {candle.title}
                    </h3>
                    <p className="font-sans text-[13px] sm:text-[14px] text-ink/70 leading-[1.4]">
                      {candle.subtitle}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
