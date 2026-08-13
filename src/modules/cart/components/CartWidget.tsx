"use client";

import { useCart } from "@/modules/cart/context/CartContext";

export function CartWidget() {
  const { count, toggleCart } = useCart();

  return (
    <button
      type="button"
      onClick={toggleCart}
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
      className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-ink-secondary transition-colors hover:border-primary hover:text-primary"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      <span className="hidden text-sm font-medium sm:inline">Cart</span>
      <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-white">
        {count}
      </span>
    </button>
  );
}
