import type { ProductDto } from "../dtos/product.dto";
import type { ByteMarketCategory, ProductModel } from "../models/product.model";

const CATEGORY_RULES: Array<{ category: ByteMarketCategory; pattern: RegExp }> = [
  { category: "Peripherals", pattern: /mouse|keyboard|headset|headphone|webcam|controller|gamepad/i },
  { category: "Monitors", pattern: /monitor|curved gaming|ips|full hd|ultra-?thin/i },
  { category: "Storage", pattern: /ssd|hard drive|hdd|nand|drive|portable/i },
  { category: "Components", pattern: /processor|graphics card|motherboard|\bram\b|power supply|\bcpu\b|\bgpu\b/i },
];

function deriveByteMarketCategory(title: string): ByteMarketCategory {
  const rule = CATEGORY_RULES.find(({ pattern }) => pattern.test(title));
  return rule?.category ?? "Components";
}

export function mapProductDtoToModel(dto: ProductDto): ProductModel {
  return {
    id: dto.id,
    name: dto.title,
    description: dto.description,
    price: dto.price,
    imageUrl: dto.image,
    rating: dto.rating.rate,
    reviewCount: dto.rating.count,
    category: deriveByteMarketCategory(dto.title),
  };
}

export function mapProductDtosToModels(dtos: ProductDto[]): ProductModel[] {
  return dtos.map(mapProductDtoToModel);
}
