import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkshopsPageClient from "@/components/WorkshopsPageClient";

export const metadata: Metadata = {
  title: "Candle Making Workshops | Online, Group & Private | Nivati",
  description:
    "Beginner friendly online, group, and individual candle making workshops by Nivati. Learn soy and gel candle processes, studio safety, raw materials and tools, and how to start your own candle business.",
};

export default function WorkshopsPage() {
  return (
    <main className="relative min-h-screen flex flex-col bg-creme selection:bg-olive selection:text-creme">
      <Navbar />
      <div className="grow">
        <WorkshopsPageClient />
      </div>
      <Footer />
    </main>
  );
}
