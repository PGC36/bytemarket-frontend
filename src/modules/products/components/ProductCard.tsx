import Image from "next/image";
import type { ProductModel } from "@/modules/products/models/product.model";
import { formatCurrency } from "@/shared/utils/formatters";
import { AddToCartButton } from "./AddToCartButton";

interface ProductCardProps {
  product: ProductModel;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-4 shadow-sm">
      <div className="relative mb-4 h-40 w-full shrink-0 overflow-hidden rounded-md bg-background">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-4"
        />
      </div>

      <h3 className="line-clamp-2 text-sm font-semibold text-ink">{product.name}</h3>
      <p className="mt-1 line-clamp-3 text-sm text-ink-muted">{product.description}</p>

      <div className="mt-auto pt-4">
        <span className="text-lg font-bold text-primary">{formatCurrency(product.price)}</span>
        <AddToCartButton product={product} />
      </div>
    </article>
  );
}
