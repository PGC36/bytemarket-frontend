export type ByteMarketCategory = "Storage" | "Monitors" | "Components" | "Peripherals";

export const BYTE_MARKET_CATEGORIES: ByteMarketCategory[] = [
  "Storage",
  "Monitors",
  "Components",
  "Peripherals",
];

export interface ProductModel {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  category: ByteMarketCategory;
}
