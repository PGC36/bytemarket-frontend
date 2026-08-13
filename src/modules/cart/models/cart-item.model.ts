import type { ProductModel } from "@/modules/products/models/product.model";

export interface CartItemModel {
  product: ProductModel;
  quantity: number;
}
