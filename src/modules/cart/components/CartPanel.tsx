"use client";

import { useEffect } from "react";
import { useCart } from "@/modules/cart/context/CartContext";
import { formatCurrency } from "@/shared/utils/formatters";
import { CartItemRow } from "./CartItemRow";

export function CartPanel() {
  const { items, total, isOpen, closeCart, clearCart } = useCart();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeCart();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-ink/50" onClick={closeCart} aria-hidden="true" />

      <aside
        role="dialog"
        aria-label="Shopping cart"
        className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-surface shadow-lg sm:max-w-md"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <h2 className="text-lg font-bold text-ink">Your cart</h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="text-ink-secondary transition-colors hover:text-primary"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {items.length === 0 ? (
            <p className="text-sm text-ink-muted">Your cart is empty.</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-border px-4 py-4">
          <div className="flex items-center justify-between text-base font-semibold text-ink">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <button
            type="button"
            onClick={clearCart}
            disabled={items.length === 0}
            className="mt-4 w-full rounded-md border border-border py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear cart
          </button>
        </div>
      </aside>
    </div>
  );
}
