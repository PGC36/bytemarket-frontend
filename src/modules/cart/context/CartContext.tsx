"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ProductModel } from "@/modules/products/models/product.model";
import type { CartItemModel } from "../models/cart-item.model";
import * as cartService from "../services/cart.service";

const STORAGE_KEY = "bytemarket:cart";

interface CartContextValue {
  items: CartItemModel[];
  count: number;
  total: number;
  isOpen: boolean;
  addToCart: (product: ProductModel) => void;
  removeFromCart: (productId: number) => void;
  increaseQuantity: (productId: number) => void;
  decreaseQuantity: (productId: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStoredItems(): CartItemModel[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItemModel[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // localStorage must be read post-mount, never during render, so the client's
    // first paint matches the server-rendered (empty-cart) HTML and avoids a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(readStoredItems());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, isHydrated]);

  const addToCart = useCallback((product: ProductModel) => {
    setItems((prev) => cartService.addToCart(prev, product));
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setItems((prev) => cartService.removeFromCart(prev, productId));
  }, []);

  const increaseQuantity = useCallback((productId: number) => {
    setItems((prev) => cartService.increaseQuantity(prev, productId));
  }, []);

  const decreaseQuantity = useCallback((productId: number) => {
    setItems((prev) => cartService.decreaseQuantity(prev, productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems(cartService.clearCart());
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  const count = useMemo(() => cartService.getCartCount(items), [items]);
  const total = useMemo(() => cartService.getCartTotal(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count,
      total,
      isOpen,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
    }),
    [
      items,
      count,
      total,
      isOpen,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
