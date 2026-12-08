"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Bars3Icon as Menu,
  XMarkIcon as X,
} from "@heroicons/react/24/outline";
import { NavCartIcon, SearchLoupeIcon } from "@/components/Icons";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import SearchOverlay from "@/components/SearchOverlay";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/#collections" },
  { label: "About Us", href: "/#about" },
  { label: "Workshops", href: "/#workshops" },
  { label: "Wholesale", href: "/wholesale" },
];

export default function Navbar({
  lightLogo = false,
}: {
  showTopBar?: boolean;
  lightLogo?: boolean;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const { cart, setIsCartOpen } = useAppContext();
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMobileMenuOpen(false);
      setIsSearchOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const menu = mobileMenuRef.current;
    if (!menu) return;

    const focusableElements = menu.querySelectorAll<HTMLElement>(
      'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    firstElement.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        return;
      }
      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    if (href === "/") {
      if (pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (href.startsWith("/#")) {
      const targetId = href.replace("/#", "");
      if (pathname === "/") {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  return (
    <>
      {isSearchOpen && (
        <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      )}

      {/* Transparent Absolute Header */}
      <header className="absolute top-0 left-0 right-0 z-20 pointer-events-none py-[20px] lg:py-[30px]">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 flex items-center justify-between gap-[20px]">
          {/* Left: Brand Logo (50% larger) + Baseline-Aligned Nivati Wordmark */}
          <div className="pointer-events-auto">
            <Link
              href="/"
              onClick={(e) => handleLinkClick(e, "/")}
              aria-label="Nivati Home"
              className="inline-flex items-center"
            >
              <Image
                src="/images/logo.png"
                alt="Nivati"
                width={56}
                height={56}
                priority
                className={`h-[48px] w-[48px] sm:h-[56px] sm:w-[56px] object-contain shrink-0 ${
                  lightLogo ? "brightness-0 invert" : ""
                }`}
              />
            </Link>
          </div>

          {/* Desktop Right: Pure White Segmented Cells (1px rgba(0,0,0,0.2) dividers) */}
          <div className="pointer-events-auto hidden lg:flex items-stretch">
            <nav aria-label="Primary" className="flex items-stretch">
              <ul className="flex items-stretch m-0 p-0 list-none">
                {navItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : !item.href.startsWith("/#") && pathname.startsWith(item.href);

                  return (
                    <li
                      key={item.label}
                      className="bg-white border-r border-black/20 flex items-center"
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        aria-current={isActive ? "page" : undefined}
                        className="all-link px-[20px] py-[15px] text-[16px] font-sans font-medium text-ink leading-[1.2] block"
                        data-active={isActive ? "true" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Search Cell */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="bg-white border-r border-black/20 p-[15px] flex items-center justify-center text-ink hover:text-olive transition-colors cursor-pointer"
              aria-label="Search products"
            >
              <SearchLoupeIcon className="w-[20px] h-[20px]" />
            </button>

            {/* Cart Cell */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="bg-white p-[15px] relative flex items-center justify-center text-ink hover:text-olive transition-colors cursor-pointer"
              aria-label={`Open shopping cart (${totalCartCount} items)`}
            >
              <NavCartIcon className="w-[20px] h-[20px]" />
              <span className="absolute top-[5px] right-[5px] min-w-[18px] h-[18px] px-1 rounded-full bg-olive text-white text-[10px] font-sans font-bold leading-[18px] text-center">
                {totalCartCount}
              </span>
            </button>
          </div>

          {/* Mobile / Tablet Right: Segmented Action Cells */}
          <div className="pointer-events-auto flex lg:hidden items-stretch bg-white border border-black/15">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="w-[44px] h-[44px] border-r border-black/15 text-ink flex items-center justify-center cursor-pointer"
              aria-label="Search"
            >
              <SearchLoupeIcon className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="w-[44px] h-[44px] border-r border-black/15 relative text-ink flex items-center justify-center cursor-pointer"
              aria-label={`Open shopping cart (${totalCartCount} items)`}
            >
              <NavCartIcon className="w-5 h-5" />
              <span className="absolute top-[4px] right-[4px] min-w-[16px] h-[16px] px-1 rounded-full bg-olive text-white text-[9px] font-sans font-bold leading-[16px] text-center">
                {totalCartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-[44px] h-[44px] text-ink flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Dropdown / Fullscreen Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-white px-5 py-6 lg:hidden flex flex-col pointer-events-auto"
          >
            <div className="flex items-center justify-between border-b border-black/15 pb-4">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Nivati Home"
                className="inline-flex items-center"
              >
                <Image
                  src="/images/logo.png"
                  alt="Nivati"
                  width={48}
                  height={48}
                  className="h-[48px] w-[48px] object-contain shrink-0"
                />
              </Link>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-11 h-11 flex items-center justify-center text-ink cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col mt-4">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.startsWith("/#") && pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      handleLinkClick(e, item.href);
                    }}
                    className={`py-3.5 border-b border-black/10 font-serif text-[20px] leading-[1.2] ${
                      isActive ? "text-olive" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto pt-6 flex flex-col gap-3">
              <Link
                href="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-4 bg-olive text-creme text-center font-sans text-base font-medium"
              >
                Shop All Candles
              </Link>
              <div className="flex items-center justify-between text-xs font-sans text-ink/60 pt-1">
                <span>Hand-poured in Kathmandu</span>
                <a href="tel:+9779842003249" className="underline">
                  +977 9842003249
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
