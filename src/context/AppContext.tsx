"use client";

import { ReactNode, useState, useEffect, useContext, createContext } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  CART_STORAGE_KEY,
  canPersistCart,
  clearEssentialCartStorage,
} from '@/lib/cookies';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  metadata?: {
    color?: string;
    fragrance?: string;
    message?: string;
  };
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string, metadata?: CartItem['metadata']) => void;
  updateQuantity: (id: string, quantity: number, metadata?: CartItem['metadata']) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Clear any leftover Service Workers from other localhost projects that can serve stale CSS/JS
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
    const isLocalhost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    if (!isLocalhost) return;

    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker
      .getRegistrations()
      .then(async (regs) => {
        if (regs.length === 0) return;
        await Promise.all(regs.map((r) => r.unregister()));
        if (hadController && !sessionStorage.getItem('nivati_sw_cleared')) {
          sessionStorage.setItem('nivati_sw_cleared', '1');
          window.location.reload();
        }
      })
      .catch(() => {});
  }, []);

  // Load cart from localStorage only when cart persistence is permitted (Accept All or Essential Only)
  useEffect(() => {
    try {
      if (canPersistCart()) {
        const storedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (storedCart) {
          requestAnimationFrame(() => {
            setCart(JSON.parse(storedCart));
          });
        }
      }
    } catch (e) {
      console.error('Error loading cart from localStorage:', e);
    }
    requestAnimationFrame(() => {
      setIsLoaded(true);
    });
  }, []);

  // Save cart to localStorage when allowed; clear if user rejects cookies
  useEffect(() => {
    if (!isLoaded) return;
    try {
      if (canPersistCart()) {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      } else {
        clearEssentialCartStorage();
      }
    } catch (e) {
      console.error('Error syncing cart storage:', e);
    }
  }, [cart, isLoaded]);

  // React immediately when user updates cookie preferences in the banner
  useEffect(() => {
    const handleConsentChange = () => {
      if (!canPersistCart()) {
        clearEssentialCartStorage();
      } else {
        try {
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        } catch {
          // Ignore storage quota errors
        }
      }
    };
    window.addEventListener('nivati:consent-changed', handleConsentChange);
    return () => {
      window.removeEventListener('nivati:consent-changed', handleConsentChange);
    };
  }, [cart]);
  const addToCart = (newItem: CartItem) => {
    setCart((prev) => {
      // Create a unique key for comparing items (ID + metadata)
      const getUniqueKey = (item: CartItem) => 
        `${item.id}-${item.metadata?.color || 'default'}-${item.metadata?.fragrance || 'default'}-${item.metadata?.message || ''}`;

      const existing = prev.find((item) => getUniqueKey(item) === getUniqueKey(newItem));

      if (existing) {
        return prev.map((item) =>
          getUniqueKey(item) === getUniqueKey(newItem) 
            ? { ...item, quantity: item.quantity + newItem.quantity } 
            : item
        );
      }
      return [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string, metadata?: CartItem['metadata']) => {
    const getUniqueKey = (id: string, meta?: CartItem['metadata']) => 
      `${id}-${meta?.color || 'default'}-${meta?.fragrance || 'default'}-${meta?.message || ''}`;

    setCart((prev) => prev.filter((item) => getUniqueKey(item.id, item.metadata) !== getUniqueKey(id, metadata)));
  };

  const updateQuantity = (id: string, quantity: number, metadata?: CartItem['metadata']) => {
    if (quantity < 1) {
      removeFromCart(id, metadata);
      return;
    }
    const getUniqueKey = (id: string, meta?: CartItem['metadata']) => 
      `${id}-${meta?.color || 'default'}-${meta?.fragrance || 'default'}-${meta?.message || ''}`;

    setCart((prev) => prev.map((item) => (getUniqueKey(item.id, item.metadata) === getUniqueKey(id, metadata) ? { ...item, quantity } : item)));
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen transition-colors duration-700 w-full relative">
          {children}
        </div>
      </MotionConfig>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
