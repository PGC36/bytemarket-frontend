import type { ProductModel } from "@/modules/products/models/product.model";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: ProductModel[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
