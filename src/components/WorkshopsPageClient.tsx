"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import SplitHeading from "@/components/SplitHeading";
import {
  CandleIcon,
  FaqToggleIcon,
  QualitySealIcon,
} from "@/components/Icons";

const WHATSAPP_NUMBER = "9779842003249";

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const workshopFormats = [
  {
    id: "online",
    tag: "Live Virtual · Join Anywhere",
    title: "Online Candle Making Workshop",
    summary:
      "Learn live from your own space with clear step by step camera guidance. Follow along in real time as we walk through melting temperatures, scent blending, pouring, and troubleshooting.",
    highlights: [
      "Beginner friendly live coaching from anywhere",
      "Optional Nivati starter kit and tools shipped to your door",
      "Flexible scheduling for solo learners or remote groups",
    ],
    ctaLabel: "Book a Seat via WhatsApp",
    whatsappText:
      "Hi Nivati! I want to know more about the online candle making workshop and book a seat.",
  },
  {
    id: "group",
    tag: "Shared Sessions · Events & Teams",
    title: "Group Candle Making Workshops",
    summary:
      "A relaxed, creative gathering for friends, birthdays, bridal mornings, or studio team building. Craft custom scented jars together while sharing tools, fragrances, and guided studio tips.",
    highlights: [
      "Available online or in small group studio batches",
      "Custom scent bar and vessel options for your group",
      "Group pricing differs by headcount, contact us to inquire",
    ],
    ctaLabel: "Inquire Group Pricing",
    whatsappText:
      "Hi Nivati! I want to know more about the group candle making workshop and group pricing.",
  },
  {
    id: "individual",
    tag: "Private Session · Custom Pace",
    title: "Individual Coaching Session",
    summary:
      "Private mentorship tailored completely to your pace and goals, whether you want to master dual layer gel and soy candles, sculpted floral moulds, or launch your own small batch brand.",
    highlights: [
      "Dedicated guidance customized to your skill level",
      "Deep dive into formulas, troubleshooting and finishes",
      "Individual rates differ from group sessions, inquire directly",
    ],
    ctaLabel: "Inquire Private Session",
    whatsappText:
      "Hi Nivati! I want to know more about the individual candle making workshop and pricing.",
  },
];

const curriculumSteps = [
  {
    step: "01",
    title: "Wax Selection & Melting Basics",
    description:
      "Understand 100% natural soy wax, clear gel wax, and dual layer pouring, including how to melt evenly without scorching and read wax clarity at each temperature stage.",
  },
  {
    step: "02",
    title: "Wick Sizing, Centering & Adhesion",
    description:
      "Choose the right cotton wick for glass tumblers, concrete bowls, or sculpted moulds, and secure centered wicks cleanly using wick stickers and wooden holders.",
  },
  {
    step: "03",
    title: "Fragrance Load & Color Blending",
    description:
      "Measure phthalate free fragrance oils accurately by weight, combine top, middle, and base notes, and mix wax dyes smoothly for balanced scent throw and soft tones.",
  },
  {
    step: "04",
    title: "Pouring, Moulding & Finishing",
    description:
      "Pour at the ideal temperature to prevent frosting or sinkholes, work with silicone floral moulds, smooth tops with a heat gun, and cure for clean burning.",
  },
];

const safetyMeasures = [
  {
    title: "Controlled Melting & Temperature Checks",
    detail:
      "Always melt wax in temperature controlled electric melting pots rather than open flames, using a digital probe thermometer at every step.",
  },
  {
    title: "Fragrance Flashpoint & Ventilation",
    detail:
      "Learn fragrance oil flashpoints, safe addition temperatures, and comfortable studio ventilation habits while blending scents.",
  },
  {
    title: "Heat Safe Workspace & Vessel Testing",
    detail:
      "Protect work surfaces, handle hot pouring pitchers safely, and verify that glass and sealed concrete vessels withstand sustained candle heat.",
  },
  {
    title: "Burn Testing & Warning Labels",
    detail:
      "Practice initial burn pool checks, 5mm wick trimming, and proper safety warning labeling before gifting or selling finished candles.",
  },
];

const studioMaterials = [
  "100% Natural Soy Wax Pastilles & Crystal Clear Gel Wax",
  "Electric Wax Melting Pot, Digital Thermometer & Heat Gun",
  "Curated Fragrance Oils & Custom Wax Color Dyes",
  "Cotton Wicks with Tabs, Wick Stickers & Wooden Holders",
  "Silicone Floral & Sculpted Moulds + Blending Needle",
  "Glass Tumblers, Concrete Vessels & Safety Warning Stickers",
];

const businessPillars = [
  {
    title: "Batch Formulas & Costing",
    description:
      "Learn repeatable wax and fragrance percentages alongside straightforward cost per candle math so you can price your creations with confidence.",
  },
  {
    title: "Raw Materials & Supply Chain",
    description:
      "Source tested waxes, wicks, moulds, fragrance oils, jars, and tools directly from Nivati with zero guesswork or mismatched beginner supplies.",
  },
  {
    title: "Signature Lines & Packaging",
    description:
      "Build cohesive collections from concrete bowls to gel and soy jars complete with care cards, warning stickers, and gift ready wrapping.",
  },
];

const workshopFaqs = [
  {
    question: "Do I need any prior candle making experience?",
    answer:
      "Not at all. Every workshop is taught in a calm, beginner friendly manner from the very first step, from setting up your melting pot and thermometer to pouring and finishing your own candles.",
  },
  {
    question: "Why are prices different for group and individual workshops?",
    answer:
      "Group workshops share instruction across multiple participants and scale with headcount, while individual sessions provide dedicated private coaching tailored to your chosen candle styles or business goals. Contact us on WhatsApp and we will share clear options for your format.",
  },
  {
    question: "Do you provide raw materials and tools?",
    answer:
      "Yes! We provide the raw materials and essential tools you need to get started, including soy and gel wax, fragrance oils, dyes, wicks, moulds, jars, melting pots, thermometers, and heat guns. For online workshops, we can coordinate a complete starter kit before your session.",
  },
  {
    question: "Can this workshop help me start my own candle business?",
    answer:
      "Yes. Alongside foundational craft and safety practices, we cover repeatable batch ratios, sourcing reliable raw materials and tools, vessel testing, labeling, and practical guidance for launching small batch candle orders.",
  },
  {
    question: "How do I book a seat?",
    answer:
      "Simply tap any Book a Seat via WhatsApp button on this page. It opens an automated message to our studio (+977 9842003249) so we can confirm your preferred format, schedule, materials, and pricing right away.",
  },
];

export default function WorkshopsPageClient() {
  const prefersReducedMotion = useReducedMotion();

  const defaultWhatsAppUrl = buildWhatsAppUrl(
    "Hi Nivati! I want to know more about the candle making workshop and book a seat."
  );

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. Editorial Hero */}
      <section className="w-full bg-white pt-[104px] sm:pt-[120px] lg:pt-[132px] pb-[44px] md:pb-[68px] lg:pb-[84px]">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[36px] xl:gap-[48px] items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-[18px] sm:gap-[22px]">
              <span className="font-sans text-[13px] sm:text-[14px] uppercase tracking-[0.18em] text-olive font-medium">
                Online &amp; Studio Workshops · Pokhara &amp; Beyond
              </span>

              <SplitHeading
                as="h1"
                immediate
                text="Learn hand poured candle craft from first melt to finished flame."
                className="font-serif text-[32px] sm:text-[40px] lg:text-[48px] xl:text-[52px] font-normal leading-[1.15] text-ink"
              />

              <p className="font-sans text-[15px] sm:text-[17px] leading-[1.6] text-ink/85 max-w-[540px]">
                Beginner friendly online, group, and private candle making
                workshops crafted around real techniques, essential safety
                measures, and complete raw material and tool kits, whether you
                are pouring for calm evenings at home or building your own
                candle business.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-[14px] sm:gap-[22px] w-full sm:w-auto pt-1">
                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-mesh px-[26px] py-[15px] text-[15px] font-sans font-medium inline-flex items-center justify-center gap-[10px] text-center"
                >
                  <WhatsAppGlyph className="w-[18px] h-[18px] shrink-0" />
                  <span>Book a Seat via WhatsApp</span>
                </a>

                <a
                  href="#formats"
                  className="btn-mesh inline-flex items-center justify-center px-[26px] py-[15px] text-[15px] font-sans font-medium leading-[1.2] text-center"
                >
                  Explore Workshop Formats
                </a>
              </div>

              <div className="grid grid-cols-3 gap-[14px] sm:gap-[24px] w-full max-w-[540px] pt-[14px] border-t border-black/10">
                <div>
                  <p className="font-serif text-[18px] sm:text-[22px] text-ink leading-[1.2]">
                    Beginner Friendly
                  </p>
                  <p className="font-sans text-[12px] sm:text-[13px] text-ink/70 mt-1">
                    Step by step guidance
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[18px] sm:text-[22px] text-ink leading-[1.2]">
                    Materials Included
                  </p>
                  <p className="font-sans text-[12px] sm:text-[13px] text-ink/70 mt-1">
                    Wax, wicks, oils &amp; tools
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[18px] sm:text-[22px] text-ink leading-[1.2]">
                    Business Ready
                  </p>
                  <p className="font-sans text-[12px] sm:text-[13px] text-ink/70 mt-1">
                    Start your own studio
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-[12px] sm:gap-[16px] items-end">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-8 relative aspect-[4/5] w-full overflow-hidden bg-surface"
              >
                <Image
                  src="/images/workshops/workshop-session.jpg"
                  alt="Pouring creamy soy wax into a glass jar alongside Nivati Rose Jar and Iced Latte candles"
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 1024px) 66vw, 35vw"
                  className="object-cover object-center"
                />
              </motion.div>

              <div className="col-span-4 flex flex-col gap-[12px] sm:gap-[16px]">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-surface"
                >
                  <Image
                    src="/images/IMG_4143.jpg"
                    alt="Nivati sculpted Rose Jar Candle in marbled soy wax"
                    fill
                    priority
                    quality={85}
                    sizes="(max-width: 1024px) 33vw, 18vw"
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
                  className="relative aspect-square w-full overflow-hidden bg-surface"
                >
                  <Image
                    src="/images/IMG_4136.jpg"
                    alt="Nivati Iced Latte gel and soy wax candle"
                    fill
                    loading="lazy"
                    quality={85}
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Workshop Formats & Inquiry Pricing */}
      <section
        id="formats"
        className="w-full bg-surface py-[48px] md:py-[72px] lg:py-[90px]"
      >
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[18px] mb-[32px] lg:mb-[44px]">
            <div className="max-w-[680px] flex flex-col items-start gap-[12px]">
              <span className="font-sans text-[14px] uppercase tracking-[0.16em] text-olive font-medium">
                Workshop Formats
              </span>
              <SplitHeading
                as="h2"
                text="Online, group, and individual workshops"
                className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.2] text-ink"
              />
            </div>

            <p className="font-sans text-[14px] sm:text-[15px] leading-[1.55] text-ink/80 max-w-[430px] border-l-2 border-olive pl-4">
              Prices differ for group and individual workshops depending on
              session format, group size, and starter kit inclusion.{" "}
              <strong className="font-medium text-ink">
                Contact us to inquire
              </strong>{" "}
              for exact rates and dates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px] lg:gap-[26px]">
            {workshopFormats.map((format, idx) => (
              <motion.article
                key={format.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-white border border-black/10 p-[24px] sm:p-[30px] flex flex-col justify-between gap-[24px]"
              >
                <div className="flex flex-col gap-[14px]">
                  <span className="font-sans text-[12px] uppercase tracking-[0.14em] text-olive font-medium">
                    {format.tag}
                  </span>
                  <h3 className="font-serif text-[22px] sm:text-[24px] font-normal leading-[1.2] text-ink">
                    {format.title}
                  </h3>
                  <p className="font-sans text-[15px] leading-[1.6] text-ink/80">
                    {format.summary}
                  </p>
                  <ul className="flex flex-col gap-[10px] pt-2 border-t border-black/10">
                    {format.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-[10px] font-sans text-[14px] leading-[1.45] text-ink/85"
                      >
                        <span
                          aria-hidden="true"
                          className="w-[6px] h-[6px] rounded-full bg-olive mt-[7px] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-col gap-[10px]">
                  <p className="font-sans text-[12px] text-ink/60">
                    Custom quote · Contact us to inquire
                  </p>
                  <a
                    href={buildWhatsAppUrl(format.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-mesh w-full py-[13px] px-[18px] text-[14px] font-sans font-medium inline-flex items-center justify-center gap-[8px]"
                  >
                    <WhatsAppGlyph className="w-[16px] h-[16px] shrink-0" />
                    <span>{format.ctaLabel}</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Beginner Friendly Process & Safety Measures */}
      <section className="w-full bg-white py-[48px] md:py-[72px] lg:py-[90px]">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[44px] items-start">
            {/* Left Sticky Visual Collage (Desktop) / Top Stack (Mobile) */}
            <div className="lg:col-span-5 flex flex-col gap-[16px] lg:sticky lg:top-[110px]">
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-surface">
                <Image
                  src="/images/workshops/workshop-online-guide.jpg"
                  alt="Online candle making workshop setup with laptop, pink melting pot, thermometer, heat gun, and Nivati sculpted floral concrete bowl candle"
                  fill
                  loading="lazy"
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="grid grid-cols-2 gap-[12px] sm:gap-[16px]">
                <div className="relative aspect-square overflow-hidden bg-surface">
                  <Image
                    src="/images/workshops/workshop-scent-blending.jpg"
                    alt="Blending natural fragrance oil drops into warm melted soy wax beside a fluted pillar candle"
                    fill
                    loading="lazy"
                    quality={85}
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden bg-surface">
                  <Image
                    src="/images/IMG_4067.jpg"
                    alt="Finished concrete bowl candle with sculpted pastel floral wax blooms"
                    fill
                    loading="lazy"
                    quality={85}
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Right Curriculum & Safety Content */}
            <div className="lg:col-span-7 flex flex-col gap-[36px]">
              <div className="flex flex-col items-start gap-[14px]">
                <span className="font-sans text-[14px] uppercase tracking-[0.16em] text-olive font-medium">
                  Beginner Friendly Curriculum
                </span>
                <SplitHeading
                  as="h2"
                  text="Basic candle making processes, taught clearly from scratch"
                  className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.2] text-ink"
                />
                <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-ink/80">
                  No rushed jargon or overwhelming chemistry. We break every
                  pour down into calm, repeatable steps so first time makers
                  leave confident in how wax, wicks, scent, and vessels behave
                  together.
                </p>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] sm:gap-[20px]">
                {curriculumSteps.map((item) => (
                  <li
                    key={item.step}
                    className="bg-surface border border-black/10 p-[20px] sm:p-[24px] flex flex-col gap-[10px]"
                  >
                    <span className="font-serif text-[22px] text-olive leading-none">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-[19px] sm:text-[20px] text-ink leading-[1.25]">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[14px] sm:text-[15px] leading-[1.55] text-ink/80">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>

              {/* Safety Measures Box */}
              <div className="border border-olive/25 bg-creme p-[22px] sm:p-[28px] flex flex-col gap-[18px]">
                <div className="flex items-center gap-[12px]">
                  <QualitySealIcon
                    className="w-[32px] h-[32px] text-olive shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-sans text-[12px] uppercase tracking-[0.14em] text-olive font-medium block">
                      Safety First Studio Habits
                    </span>
                    <h3 className="font-serif text-[21px] sm:text-[24px] text-ink leading-[1.2]">
                      Essential safety measures while making candles
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] pt-2 border-t border-black/10">
                  {safetyMeasures.map((safety) => (
                    <div key={safety.title} className="flex flex-col gap-[6px]">
                      <h4 className="font-sans text-[15px] font-medium text-ink">
                        {safety.title}
                      </h4>
                      <p className="font-sans text-[14px] leading-[1.5] text-ink/75">
                        {safety.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Raw Materials, Tools & Business Launch Band (Matte Olive Editorial Section) */}
      <section className="w-full bg-olive text-white py-[52px] md:py-[76px] lg:py-[96px]">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[44px] items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-[20px]">
              <span className="font-sans text-[13px] sm:text-[14px] uppercase tracking-[0.18em] text-creme/80 font-medium">
                Materials, Tools &amp; Business Starter
              </span>

              <SplitHeading
                as="h2"
                text="Everything provided to start pouring and launch your own candle business."
                className="font-serif text-[28px] sm:text-[34px] lg:text-[42px] font-normal leading-[1.18] text-white"
              />

              <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-creme/90">
                You do not need to hunt across different vendors for compatible
                waxes, wicks, or equipment. We supply raw materials and every
                essential workshop tool, tested directly in our Pokhara studio,
                so you can practice safely and transition smoothly into selling
                your own candles.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-[20px] gap-y-[10px] w-full pt-2 border-t border-white/15">
                {studioMaterials.map((material) => (
                  <li
                    key={material}
                    className="flex items-start gap-[9px] font-sans text-[14px] leading-[1.45] text-creme/95"
                  >
                    <span
                      aria-hidden="true"
                      className="w-[5px] h-[5px] rounded-full bg-creme mt-[8px] shrink-0"
                    />
                    <span>{material}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[14px] w-full pt-3">
                {businessPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="bg-olive-deep/65 border border-white/15 p-[16px] flex flex-col gap-[6px]"
                  >
                    <h3 className="font-serif text-[17px] text-white leading-[1.25]">
                      {pillar.title}
                    </h3>
                    <p className="font-sans text-[13px] leading-[1.5] text-creme/85">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-[14px] sm:gap-[24px] w-full sm:w-auto pt-2">
                <a
                  href={buildWhatsAppUrl(
                    "Hi Nivati! I want to know more about the candle making workshop along with starter raw materials and tools for starting my own business."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-ink hover:bg-creme/90 transition-colors px-[24px] py-[14px] text-[15px] font-sans font-medium inline-flex items-center justify-center gap-[8px]"
                >
                  <WhatsAppGlyph className="w-[17px] h-[17px] shrink-0" />
                  <span>Ask About Kits &amp; Business Training</span>
                </a>

                <Link
                  href="/shop?category=Candle%20Making%20Kit"
                  className="link-sliding-line text-creme font-sans text-[15px] font-medium py-2 justify-center sm:justify-start"
                >
                  Browse Kits &amp; Materials in Shop →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-[12px] sm:gap-[16px]">
              <div className="col-span-12 relative aspect-[4/3] overflow-hidden bg-olive-deep">
                <Image
                  src="/images/workshops/workshop-kit-craft.jpg"
                  alt="Nivati candle making raw materials and tools alongside finished Tree Jar and Starfish concrete candles"
                  fill
                  loading="lazy"
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="col-span-6 relative aspect-[4/3] overflow-hidden bg-olive-deep">
                <Image
                  src="/images/kit-full-set.jpg"
                  alt="Complete Nivati candle making kit with melting pot, heat gun, moulds, jars, wicks, and labels"
                  fill
                  loading="lazy"
                  quality={85}
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="col-span-6 relative aspect-[4/3] overflow-hidden bg-olive-deep">
                <Image
                  src="/images/IMG_4068.jpg"
                  alt="Nivati Empire Pillar fluted soy candles glowing softly"
                  fill
                  loading="lazy"
                  quality={85}
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Direct WhatsApp Seat Booking Section */}
      <section
        id="book-seat"
        className="w-full bg-creme py-[48px] md:py-[72px] lg:py-[90px]"
      >
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="max-w-[760px] mx-auto bg-surface border border-black/10 p-[26px] sm:p-[40px] lg:p-[48px] flex flex-col items-center text-center gap-[20px]">
            <div className="flex items-center gap-[10px] text-olive">
              <CandleIcon className="w-[26px] h-[26px]" aria-hidden="true" />
              <span className="font-sans text-[13px] uppercase tracking-[0.16em] font-medium">
                Reserve Your Spot
              </span>
            </div>

            <SplitHeading
              as="h2"
              text="Ready to pour your first candle?"
              className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.2] text-ink"
            />

            <p className="font-sans text-[15px] sm:text-[16px] text-ink/80 max-w-[540px] leading-[1.6]">
              Prices vary for group and individual workshops. Message us
              directly on WhatsApp to ask about upcoming dates, pricing, and
              starter material bundles.
            </p>

            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-mesh w-full sm:w-auto px-[28px] py-[15px] text-[15px] font-sans font-medium inline-flex items-center justify-center gap-[10px]"
            >
              <WhatsAppGlyph className="w-[18px] h-[18px] shrink-0" />
              <span>Book a Seat via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. Workshop FAQs */}
      <section className="w-full bg-white py-[44px] md:py-[72px] lg:py-[90px]">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="flex flex-col gap-[24px] sm:gap-[30px] lg:gap-[40px]">
            <div className="flex flex-col items-center justify-center text-center gap-[14px] lg:gap-[18px]">
              <span className="font-sans text-[14px] uppercase tracking-[0.16em] text-olive font-medium">
                Workshop Questions
              </span>
              <SplitHeading
                as="h2"
                text="Everything to know before you pour"
                className="font-serif text-[28px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.2] text-ink"
              />
            </div>

            <div className="w-full max-w-[900px] mx-auto flex flex-col gap-[12px] sm:gap-[18px] lg:gap-[22px]">
              {workshopFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="faq-details group bg-surface w-full"
                >
                  <summary className="list-none [&::-webkit-details-marker]:hidden p-[16px] sm:p-[20px] flex items-center justify-between gap-[14px] cursor-pointer select-none font-serif text-[18px] sm:text-[22px] font-medium leading-[1.3] text-ink">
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
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function WhatsAppGlyph({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
