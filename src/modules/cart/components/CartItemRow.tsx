"use client";

import Image from "next/image";
import { useCart } from "@/modules/cart/context/CartContext";
import { formatCurrency } from "@/shared/utils/formatters";
import type { CartItemModel } from "../models/cart-item.model";

interface CartItemRowProps {
  item: CartItemModel;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const subtotal = item.product.price * item.quantity;

  return (
    <li className="flex gap-3">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-background">
        <Image
          src={item.product.imageUrl}
          alt={item.product.name}
          fill
          sizes="64px"
          className="object-contain p-1"
        />
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-2 text-sm font-medium text-ink">{item.product.name}</p>
          <button
            type="button"
            onClick={() => removeFromCart(item.product.id)}
            aria-label={`Remove ${item.product.name} from cart`}
            className="shrink-0 text-ink-muted transition-colors hover:text-danger"
          >
            ✕
          </button>
        </div>

        <p className="mt-1 text-xs text-ink-muted">{formatCurrency(item.product.price)} each</p>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => decreaseQuantity(item.product.id)}
              aria-label="Decrease quantity"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-ink-secondary transition-colors hover:border-primary hover:text-primary"
            >
              −
            </button>
            <span className="w-4 text-center text-sm text-ink">{item.quantity}</span>
            <button
              type="button"
              onClick={() => increaseQuantity(item.product.id)}
              aria-label="Increase quantity"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-ink-secondary transition-colors hover:border-primary hover:text-primary"
            >
              +
            </button>
          </div>

          <span className="text-sm font-semibold text-ink">{formatCurrency(subtotal)}</span>
        </div>
      </div>
    </li>
  );
}
