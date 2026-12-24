"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { findProduct } from "@/lib/products";

export type CartItem = { slug: string; qty: number; shade?: string };

type Ctx = {
  items: CartItem[];
  add: (slug: string, qty?: number, shade?: string) => void;
  setQty: (slug: string, shade: string | undefined, qty: number) => void;
  remove: (slug: string, shade: string | undefined) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const CartCtx = createContext<Ctx | null>(null);

const KEY = "unb-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed.filter((i) => i && i.slug));
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, loaded]);

  const add = useCallback((slug: string, qty = 1, shade?: string) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.slug === slug && i.shade === shade);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { slug, qty, shade }];
    });
  }, []);

  const setQty = useCallback(
    (slug: string, shade: string | undefined, qty: number) => {
      setItems((prev) => {
        if (qty <= 0) return prev.filter((i) => !(i.slug === slug && i.shade === shade));
        return prev.map((i) =>
          i.slug === slug && i.shade === shade ? { ...i, qty } : i
        );
      });
    },
    []
  );

  const remove = useCallback((slug: string, shade: string | undefined) => {
    setItems((prev) => prev.filter((i) => !(i.slug === slug && i.shade === shade)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => {
    const p = findProduct(i.slug);
    return s + (p ? p.price * i.qty : 0);
  }, 0);

  return (
    <CartCtx.Provider value={{ items, add, setQty, remove, clear, count, subtotal }}>
      {children}
    </CartCtx.Provider>
  );
}

export function useCart(): Ctx {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
