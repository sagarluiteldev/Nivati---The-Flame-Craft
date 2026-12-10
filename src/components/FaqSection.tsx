"use client";

import { motion } from "framer-motion";
import { FaqToggleIcon } from "@/components/Icons";
import SplitHeading from "@/components/SplitHeading";

const faqs = [
  {
    question: "What wax do you use for Nivati candles?",
    answer:
      "Our candles are crafted with 100% natural soy wax and dual layer gel & soy blends, paired with clean burning cotton wicks and phthalate free oils for a smooth, consistent burn.",
  },
  {
    question: "Can I customize candle colors, fragrances, and messages?",
    answer:
      "Yes! Most of our concrete jars, signature jars, and basic jars can be personalized with your preferred jar color, fragrance from 18 scents, and a custom name or hidden message.",
  },
  {
    question: "How should I care for my candle?",
    answer:
      "Keep the wick trimmed to about 5mm before each burn, burn on a stable heat safe surface, allow the first melt pool to reach the jar edges, and never leave a lit candle unattended.",
  },
  {
    question: "What fragrance styles can I expect?",
    answer:
      "Nivati explores floral, woody, fresh citrus, coffee, and softly sweet scent profiles designed to bring warmth and calm to everyday spaces.",
  },
  {
    question: "How are Nivati candles packaged and delivered?",
    answer:
      "Each candle is carefully packed in eco conscious protective wrapping to safeguard glass and concrete vessels during local Pokhara (1 to 2 days) and nationwide (2 to 5 days) delivery.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-[44px] md:py-[72px] lg:py-[90px] bg-creme">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-[24px] sm:gap-[30px] lg:gap-[40px]">
          <div className="flex flex-col items-center justify-center text-center gap-[16px] lg:gap-[20px]">
            <span className="font-sans text-[16px] text-ink leading-[1.2]">
              FAQs
            </span>
            <SplitHeading
              as="h2"
              text="Frequently asked questions"
              className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.2] text-ink"
            />
          </div>

          <div className="w-full max-w-[900px] mx-auto flex flex-col gap-[12px] sm:gap-[20px] lg:gap-[30px]">
            {faqs.map((faq, idx) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <details className="faq-details group bg-surface w-full">
                  <summary className="list-none [&::-webkit-details-marker]:hidden p-[16px] sm:p-[20px] flex items-center justify-between gap-[14px] cursor-pointer select-none font-serif text-[18px] sm:text-[24px] font-medium leading-[1.3] sm:leading-[1.2] text-ink">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="w-[26px] h-[26px] shrink-0 flex items-center justify-center text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45"
                    >
                      <FaqToggleIcon className="w-[26px] h-[26px]" />
                    </span>
                  </summary>
                  <div className="px-[16px] sm:px-[20px]">
                    <p className="max-w-[730px] pb-[16px] sm:pb-[20px] font-sans text-[15px] sm:text-[16px] text-ink/85 leading-[1.6]">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
