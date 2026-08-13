import { localProducts } from "@/data/db";
import { httpClient } from "@/shared/services/http-client";
import type { ProductDto } from "../dtos/product.dto";
import { mapProductDtosToModels } from "../mappers/product.mapper";
import type { ByteMarketCategory, ProductModel } from "../models/product.model";

const ELECTRONICS_ENDPOINT = "https://fakestoreapi.com/products/category/electronics";

export type PriceSortOrder = "asc" | "desc";

export async function getAllProducts(): Promise<ProductModel[]> {
  let apiDtos: ProductDto[] = [];

  try {
    apiDtos = await httpClient.get<ProductDto[]>(ELECTRONICS_ENDPOINT);
  } catch {
    apiDtos = [];
  }

  return mapProductDtosToModels([...apiDtos, ...localProducts]);
}

export async function getProductById(id: number): Promise<ProductModel | null> {
  const products = await getAllProducts();
  return products.find((product) => product.id === id) ?? null;
}

export async function getProductsByCategory(category: ByteMarketCategory): Promise<ProductModel[]> {
  const products = await getAllProducts();
  return filterProductsByCategory(products, category);
}

export function filterProductsByCategory(
  products: ProductModel[],
  category: ByteMarketCategory | null,
): ProductModel[] {
  if (!category) {
    return products;
  }
  return products.filter((product) => product.category === category);
}

export function sortProductsByPrice(
  products: ProductModel[],
  order: PriceSortOrder | null,
): ProductModel[] {
  if (!order) {
    return products;
  }
  return [...products].sort((a, b) => (order === "asc" ? a.price - b.price : b.price - a.price));
}
