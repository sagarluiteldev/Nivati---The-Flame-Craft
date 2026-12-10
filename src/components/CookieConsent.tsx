"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ASSET_CACHE_NAME,
  getCookie,
  getCookieConsent,
  getCachedCatalog,
  isOptimizationEnabled,
  setCachedCatalog,
  setCookie,
  setCookieConsent,
  VISITS_COOKIE_NAME,
  type CookieConsentValue,
} from "@/lib/cookies";
import type { Product } from "@/lib/data";

const WARM_ROUTES = ["/shop", "/workshops", "/about", "/wholesale"];
const WARM_IMAGES = [
  "/images/shop-banner.jpg",
  "/images/IMG_4143.jpg",
  "/images/IMG_4067.jpg",
  "/images/IMG_4136.jpg",
  "/images/workshops/workshop-session.jpg",
];

function shouldConserveData(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  return Boolean(conn?.saveData);
}

const CONSENT_LABELS: Record<CookieConsentValue, string> = {
  accepted: "Accept All",
  essential: "Essential Only",
  rejected: "Reject All",
};

export default function CookieConsent() {
  const router = useRouter();
  const [consent, setConsent] = useState<CookieConsentValue | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const runPerformanceOptimization = useCallback(() => {
    if (!isOptimizationEnabled()) return;

    // Track recurring visits in a lightweight cookie
    const currentVisits = Number(getCookie(VISITS_COOKIE_NAME) || "0");
    if (!Number.isNaN(currentVisits)) {
      setCookie(VISITS_COOKIE_NAME, String(currentVisits + 1));
    }

    const executeWarmup = () => {
      // 1. Prefetch primary routes so returning visitor navigation is instant
      WARM_ROUTES.forEach((route) => {
        router.prefetch(route);
      });

      if (shouldConserveData()) return;

      // 2. Warm live product catalog cache for instant search & browsing
      if (!getCachedCatalog()) {
        fetch("/api/products")
          .then((res) => (res.ok ? res.json() : null))
          .then((data: Product[] | null) => {
            if (Array.isArray(data) && data.length > 0) {
              setCachedCatalog(data);
            }
          })
          .catch(() => {});
      }

      // 3. Warm key images in browser Cache Storage + HTTP cache for repeat visits
      if (typeof caches !== "undefined") {
        caches
          .open(ASSET_CACHE_NAME)
          .then(async (cache) => {
            await Promise.all(
              WARM_IMAGES.map(async (src) => {
                const match = await cache.match(src);
                if (!match) {
                  await cache.add(src).catch(() => {});
                }
              })
            );
          })
          .catch(() => {});
      } else {
        WARM_IMAGES.forEach((src) => {
          fetch(src, { cache: "force-cache" }).catch(() => {});
        });
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(executeWarmup, { timeout: 2000 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(executeWarmup, 600);
    return () => window.clearTimeout(timer);
  }, [router]);

  useEffect(() => {
    const existing = getCookieConsent();
    const timer = window.setTimeout(() => {
      setConsent(existing);
      setIsVisible(existing === null);
    }, 0);

    let cleanupWarmup: (() => void) | undefined;
    if (existing === "accepted") {
      cleanupWarmup = runPerformanceOptimization();
    }

    const handleOpenSettings = () => {
      setConsent(getCookieConsent());
      setIsVisible(true);
    };
    window.addEventListener("nivati:open-cookie-settings", handleOpenSettings);

    return () => {
      window.clearTimeout(timer);
      cleanupWarmup?.();
      window.removeEventListener(
        "nivati:open-cookie-settings",
        handleOpenSettings
      );
    };
  }, [runPerformanceOptimization]);

  const handleChoice = (choice: CookieConsentValue) => {
    setCookieConsent(choice);
    setConsent(choice);
    setIsVisible(false);
    if (choice === "accepted") {
      runPerformanceOptimization();
    }
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 z-50 sm:max-w-[460px] bg-white border border-black/15 shadow-[0_14px_40px_rgba(24,34,25,0.14)] p-[16px] sm:p-[20px]"
    >
      <div className="flex flex-col gap-[12px]">
        <div className="flex items-start justify-between gap-[12px]">
          <div className="flex flex-col gap-[4px]">
            <h2 className="font-serif text-[18px] text-ink leading-[1.2]">
              Cookie Preferences
            </h2>
            {consent !== null && (
              <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-olive font-medium">
                Active: {CONSENT_LABELS[consent]}
              </span>
            )}
          </div>
          {consent !== null && (
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              aria-label="Close cookie preferences"
              className="text-ink/50 hover:text-ink font-sans text-[13px] leading-none px-1.5 py-1 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        <p className="font-sans text-[13px] leading-[1.5] text-ink/80">
          Choose how Nivati uses cookies: <strong>Accept All</strong> enables
          cart saving, route prefetching, and asset caching for faster repeat
          visits; <strong>Essential Only</strong> keeps just your shopping bag
          and preference; <strong>Reject All</strong> saves zero persistent
          cookies or local storage.{" "}
          <Link href="/privacy" className="underline text-ink hover:text-olive">
            Privacy Policy
          </Link>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[8px] pt-1">
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="btn-mesh py-[10px] px-[12px] text-[13px] font-sans font-medium cursor-pointer text-center"
          >
            Accept All
          </button>
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            className="py-[10px] px-[12px] border border-black/20 bg-surface text-ink hover:border-olive text-[13px] font-sans font-medium transition-colors cursor-pointer text-center"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("rejected")}
            className="py-[10px] px-[12px] border border-black/15 bg-white text-ink/80 hover:text-ink hover:border-black/40 text-[13px] font-sans font-medium transition-colors cursor-pointer text-center"
          >
            Reject All
          </button>
        </div>
      </div>
    </aside>
  );
}
