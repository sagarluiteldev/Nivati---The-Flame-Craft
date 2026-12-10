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
  { label: "About Us", href: "/about" },
  { label: "Workshops", href: "/workshops" },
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

      {/* Click-away backdrop for mobile dropdown menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.42, 0, 0.58, 1] }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/20 backdrop-blur-[1px] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Fixed Mobile Header / Transparent Desktop Header */}
      <header className="fixed lg:absolute top-0 left-0 right-0 z-40 pointer-events-none bg-white/95 backdrop-blur-md border-b border-black/10 lg:bg-transparent lg:backdrop-blur-none lg:border-b-0">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-[12px] lg:py-[30px] flex items-center justify-between gap-[20px]">
          {/* Left: Brand Logo */}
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
                className={`h-[44px] w-[44px] sm:h-[48px] sm:w-[48px] lg:h-[56px] lg:w-[56px] object-contain shrink-0 ${
                  lightLogo ? "lg:brightness-0 lg:invert" : ""
                }`}
              />
            </Link>
          </div>

          {/* Desktop Right: Transparent Adaptive Links on Dark Hero (/shop) or Segmented White Bar */}
          <div
            className={`pointer-events-auto hidden lg:flex items-stretch ${
              lightLogo ? "gap-2" : ""
            }`}
          >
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
                      className={
                        lightLogo
                          ? "flex items-center"
                          : "bg-white border-r border-black/20 flex items-center"
                      }
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        aria-current={isActive ? "page" : undefined}
                        className={
                          lightLogo
                            ? "all-link px-[16px] py-[10px] text-[16px] font-sans font-medium text-white leading-[1.2] block"
                            : "all-link px-[20px] py-[15px] text-[16px] font-sans font-medium text-ink leading-[1.2] block"
                        }
                        data-active={isActive ? "true" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Search Action */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className={
                lightLogo
                  ? "p-[10px] flex items-center justify-center text-white hover:opacity-75 transition-opacity cursor-pointer"
                  : "bg-white border-r border-black/20 p-[15px] flex items-center justify-center text-ink hover:text-olive transition-colors cursor-pointer"
              }
              aria-label="Search products"
            >
              <SearchLoupeIcon className="w-[20px] h-[20px]" />
            </button>

            {/* Cart Action */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className={
                lightLogo
                  ? "p-[10px] relative flex items-center justify-center text-white hover:opacity-75 transition-opacity cursor-pointer"
                  : "bg-white p-[15px] relative flex items-center justify-center text-ink hover:text-olive transition-colors cursor-pointer"
              }
              aria-label={`Open shopping cart (${totalCartCount} items)`}
            >
              <NavCartIcon className="w-[20px] h-[20px]" />
              <span
                className={`absolute ${
                  lightLogo
                    ? "top-[2px] right-[1px] bg-white text-olive"
                    : "top-[5px] right-[5px] bg-olive text-white"
                } min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-sans font-bold leading-[18px] text-center`}
              >
                {totalCartCount}
              </span>
            </button>
          </div>

          {/* Mobile / Tablet Right: Clean Borderless Icon Controls */}
          <div className="pointer-events-auto flex lg:hidden items-center gap-1">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="w-[44px] h-[44px] text-ink flex items-center justify-center cursor-pointer"
              aria-label="Search"
            >
              <SearchLoupeIcon className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="w-[44px] h-[44px] relative text-ink flex items-center justify-center cursor-pointer"
              aria-label={`Open shopping cart (${totalCartCount} items)`}
            >
              <NavCartIcon className="w-5 h-5" />
              <span className="absolute top-[5px] right-[4px] min-w-[16px] h-[16px] px-1 rounded-full bg-olive text-white text-[9px] font-sans font-bold leading-[16px] text-center">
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
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu Opening Smoothly Directly Below Header */}
        <AnimatePresence initial={false}>
          {isMobileMenuOpen && (
            <motion.div
              ref={mobileMenuRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-white border-t border-black/10 shadow-[0_18px_40px_rgba(24,34,25,0.12)] pointer-events-auto will-change-[opacity,clip-path]"
            >
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="px-4 sm:px-6 pt-2 pb-5 flex flex-col"
              >
                <nav aria-label="Mobile" className="flex flex-col">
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
                        className={`py-3 border-b border-black/10 font-serif text-[19px] leading-[1.2] transition-colors ${
                          isActive ? "text-olive" : "text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="pt-4 flex flex-col gap-3">
                  <Link
                    href="/shop"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full py-3.5 bg-olive text-creme text-center font-sans text-sm font-medium tracking-wide"
                  >
                    Shop All Candles
                  </Link>
                  <div className="flex items-center justify-between text-xs font-sans text-ink/60 pt-1">
                    <span>Hand poured in Pokhara</span>
                    <a href="tel:+9779842003249" className="underline">
                      +977 9842003249
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
