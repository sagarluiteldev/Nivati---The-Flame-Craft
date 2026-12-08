import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex flex-col bg-creme">
      <Navbar />

      <div className="grow w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-[150px] pb-[80px] sm:pt-[180px] sm:pb-[100px] flex flex-col items-center justify-center text-center">
        <p
          className="font-sans font-normal text-olive leading-[0.8] select-none"
          style={{ fontSize: "clamp(140px, 24vw, 396px)" }}
          aria-hidden="true"
        >
          404
        </p>

        <h1 className="text-[30px] sm:text-[38px] lg:text-[44px] font-serif font-normal text-ink mt-[24px] mb-[12px] leading-[1.2]">
          Page Not Found
        </h1>

        <p className="text-ink font-sans text-[15px] sm:text-[16px] max-w-md mb-[28px] leading-[1.4]">
          The page you are looking for doesn&apos;t exist or has been moved
        </p>

        <Link
          href="/"
          className="px-[40px] py-[16px] bg-olive hover:bg-olive-deep text-white font-sans text-[16px] font-medium leading-[1.2] transition-colors inline-flex items-center justify-center"
        >
          Go Home
        </Link>
      </div>

      <Footer />
    </main>
  );
}
