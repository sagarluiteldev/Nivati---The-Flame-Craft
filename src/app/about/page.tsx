import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | Nivati, The Flame Craft",
  description:
    "Discover how Nivati began in Pokhara with a simple idea: making handmade, customized scented candles accessible across Nepal at thoughtful prices.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen flex flex-col bg-creme selection:bg-olive selection:text-creme">
      <Navbar />
      <div className="grow">
        <AboutPageClient />
      </div>
      <Footer />
    </main>
  );
}
