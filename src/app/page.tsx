import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuoteMarquee from "@/components/QuoteMarquee";
import AboutSection from "@/components/AboutSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import { getPublicCatalogProducts } from "@/lib/catalog-server";

const ShowcaseTabs = dynamic(() => import("@/components/ShowcaseTabs"));
const Experience = dynamic(() => import("@/components/Experience"));
const Workshops = dynamic(() => import("@/components/Workshops"));
const Collections = dynamic(() => import("@/components/Collections"));
const NewArrivals = dynamic(() => import("@/components/NewArrivals"));
const FaqSection = dynamic(() => import("@/components/FaqSection"));
const InstagramMarquee = dynamic(() => import("@/components/InstagramMarquee"));
const Footer = dynamic(() => import("@/components/Footer"));

export default async function Home() {
  const products = await getPublicCatalogProducts();

  return (
    <main className="relative bg-creme selection:bg-olive selection:text-creme">
      <Navbar />
      <Hero />
      <QuoteMarquee />
      <AboutSection />
      <FeaturedProducts products={products} />
      <ShowcaseTabs />
      <Experience />
      <Workshops />
      <Collections />
      <NewArrivals products={products} />
      <FaqSection />
      <InstagramMarquee />
      <Footer />
    </main>
  );
}
