import type { ProductModel } from "@/modules/products/models/product.model";
import type { CartItemModel } from "../models/cart-item.model";

export function addToCart(items: CartItemModel[], product: ProductModel): CartItemModel[] {
  const isAlreadyInCart = items.some((item) => item.product.id === product.id);

  if (isAlreadyInCart) {
    return increaseQuantity(items, product.id);
  }

  return [...items, { product, quantity: 1 }];
}

export function removeFromCart(items: CartItemModel[], productId: number): CartItemModel[] {
  return items.filter((item) => item.product.id !== productId);
}

export function increaseQuantity(items: CartItemModel[], productId: number): CartItemModel[] {
  return items.map((item) =>
    item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
  );
}

export function decreaseQuantity(items: CartItemModel[], productId: number): CartItemModel[] {
  return items
    .map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
    .filter((item) => item.quantity > 0);
}

export function clearCart(): CartItemModel[] {
  return [];
}

export function getCartCount(items: CartItemModel[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotal(items: CartItemModel[]): number {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}
