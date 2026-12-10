"use client";

import type { Product } from "@/lib/data";

export type CookieConsentValue = "accepted" | "essential" | "rejected";

export const CONSENT_COOKIE_NAME = "nivati_cookie_consent";
export const VISITS_COOKIE_NAME = "nivati_visits";
export const LAST_CATEGORY_COOKIE_NAME = "nivati_last_category";
export const REJECT_SESSION_KEY = "nivati_cookie_rejected";
export const CART_STORAGE_KEY = "nivati-cart";
export const CATALOG_CACHE_KEY = "nivati_catalog_cache_v1";
export const ASSET_CACHE_NAME = "nivati-assets-v1";
export const CATALOG_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const SIX_MONTHS_SECONDS = 60 * 60 * 24 * 180;

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const encodedName = `${encodeURIComponent(name)}=`;
  const parts = document.cookie ? document.cookie.split("; ") : [];
  for (const part of parts) {
    if (part.startsWith(encodedName)) {
      return decodeURIComponent(part.slice(encodedName.length));
    }
  }
  return null;
}

export function setCookie(
  name: string,
  value: string,
  maxAgeSeconds = SIX_MONTHS_SECONDS
): void {
  if (typeof document === "undefined") return;
  const isHttps =
    typeof window !== "undefined" && window.location.protocol === "https:";
  const secureFlag = isHttps ? "; Secure" : "";
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(
    value
  )}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax${secureFlag}`;
}

export function deleteCookie(name: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; Path=/; SameSite=Lax`;
}

export function getCookieConsent(): CookieConsentValue | null {
  const cookieVal = getCookie(CONSENT_COOKIE_NAME);
  if (cookieVal === "accepted" || cookieVal === "essential") {
    return cookieVal;
  }
  try {
    if (
      typeof sessionStorage !== "undefined" &&
      sessionStorage.getItem(REJECT_SESSION_KEY) === "1"
    ) {
      return "rejected";
    }
  } catch {
    // Ignore storage access errors
  }
  return null;
}

export function canPersistCart(): boolean {
  const consent = getCookieConsent();
  return consent === "accepted" || consent === "essential";
}

export function isOptimizationEnabled(): boolean {
  return getCookieConsent() === "accepted";
}

export function setCookieConsent(value: CookieConsentValue): void {
  if (value === "rejected") {
    // Zero persistent cookies or localStorage allowed on Reject All
    deleteCookie(CONSENT_COOKIE_NAME);
    clearPerformanceCaches();
    clearEssentialCartStorage();
    try {
      sessionStorage.setItem(REJECT_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  } else {
    try {
      sessionStorage.removeItem(REJECT_SESSION_KEY);
    } catch {
      // Ignore storage access errors
    }
    setCookie(CONSENT_COOKIE_NAME, value);
    if (value === "essential") {
      clearPerformanceCaches();
    }
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("nivati:consent-changed", { detail: value })
    );
  }
}

export function clearEssentialCartStorage(): void {
  try {
    localStorage.removeItem(CART_STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}

export function clearPerformanceCaches(): void {
  deleteCookie(VISITS_COOKIE_NAME);
  deleteCookie(LAST_CATEGORY_COOKIE_NAME);
  try {
    localStorage.removeItem(CATALOG_CACHE_KEY);
  } catch {
    // Ignore storage access errors
  }
  if (typeof caches !== "undefined") {
    caches.delete(ASSET_CACHE_NAME).catch(() => {});
  }
}

interface CatalogCachePayload {
  timestamp: number;
  products: Product[];
}

export function getCachedCatalog(): Product[] | null {
  if (!isOptimizationEnabled()) return null;
  try {
    const raw = localStorage.getItem(CATALOG_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CatalogCachePayload;
    if (
      !parsed ||
      !Array.isArray(parsed.products) ||
      typeof parsed.timestamp !== "number"
    ) {
      return null;
    }
    if (Date.now() - parsed.timestamp > CATALOG_CACHE_TTL_MS) {
      return null;
    }
    return parsed.products;
  } catch {
    return null;
  }
}

export function setCachedCatalog(products: Product[]): void {
  if (!isOptimizationEnabled()) return;
  try {
    const payload: CatalogCachePayload = {
      timestamp: Date.now(),
      products,
    };
    localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}
