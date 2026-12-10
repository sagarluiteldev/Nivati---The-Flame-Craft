"use client";

import { motion } from "framer-motion";
import {
  DeliveryIcon,
  SupportPhoneIcon,
  CandleIcon,
  QualitySealIcon,
} from "@/components/Icons";
import SplitHeading from "@/components/SplitHeading";

const reasons = [
  {
    icon: DeliveryIcon,
    title: "Fast & Safe Delivery",
    description:
      "Carefully packed candles arrive ready to enjoy, with protective packaging designed to keep every jar and sculpted piece looking beautiful.",
  },
  {
    icon: SupportPhoneIcon,
    title: "Personal Scent Guidance",
    description:
      "Questions about fragrance, custom colors, or candle care? Reach our Pokhara studio team directly via WhatsApp anytime.",
  },
  {
    icon: CandleIcon,
    title: "Everyday Luxury Candles",
    description:
      "From minimalist concrete soy jars to sculpted botanical pieces, every candle is hand poured to look beautiful before, during, and after the burn.",
  },
  {
    icon: QualitySealIcon,
    title: "Thoughtful Packaging",
    description:
      "Each order is prepared in small batches with reusable vessels and plastic free packaging, ready for gifting the moment it arrives.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-[44px] md:py-[72px] lg:py-[90px] bg-creme">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-[24px] sm:gap-[30px] lg:gap-[40px]">
          <div className="flex flex-col items-start gap-[16px] lg:gap-[20px]">
            <span className="font-sans text-[16px] text-ink leading-[1.2]">
              Why Choose Us
            </span>
            <SplitHeading
              as="h2"
              text="Why Choose Nivati"
              className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.2] text-ink"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] sm:gap-[24px] lg:gap-[26px]">
            {reasons.map((reason, idx) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group border-t border-black/10 pt-[22px] sm:pt-[30px] flex flex-col items-start gap-[24px] sm:gap-[36px] lg:gap-[48px]"
              >
                <reason.icon
                  className="w-[40px] h-[40px] text-olive shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-[10px] w-full">
                  <h3 className="font-serif text-[20px] xl:text-[22px] font-medium leading-[1.2] text-ink">
                    {reason.title}
                  </h3>
                  <p className="font-sans text-[15px] lg:text-[16px] leading-[1.4] text-ink/85">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
