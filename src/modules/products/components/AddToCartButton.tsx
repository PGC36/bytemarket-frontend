"use client";

import { useCart } from "@/modules/cart/context/CartContext";
import type { ProductModel } from "@/modules/products/models/product.model";

interface AddToCartButtonProps {
  product: ProductModel;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      onClick={() => addToCart(product)}
      className="mt-3 w-full rounded-md bg-primary py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
    >
      Add to cart
    </button>
  );
}
