import { Suspense } from "react";
import { ProductFilters } from "@/modules/products/components/ProductFilters";
import { ProductGrid } from "@/modules/products/components/ProductGrid";
import {
  BYTE_MARKET_CATEGORIES,
  type ByteMarketCategory,
  type ProductModel,
} from "@/modules/products/models/product.model";
import {
  filterProductsByCategory,
  getAllProducts,
  sortProductsByPrice,
  type PriceSortOrder,
} from "@/modules/products/services/product.service";

interface CatalogPageProps {
  searchParams: Promise<{ category?: string; sort?: string }>;
}

function parseCategory(value: string | undefined): ByteMarketCategory | null {
  return (BYTE_MARKET_CATEGORIES as string[]).includes(value ?? "")
    ? (value as ByteMarketCategory)
    : null;
}

function parseSort(value: string | undefined): PriceSortOrder | null {
  return value === "asc" || value === "desc" ? value : null;
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const category = parseCategory(params.category);
  const sort = parseSort(params.sort);

  let products: ProductModel[] = [];
  let hasError = false;

  try {
    const allProducts = await getAllProducts();
    products = sortProductsByPrice(filterProductsByCategory(allProducts, category), sort);
  } catch {
    hasError = true;
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-ink">Catalog</h1>

      <div className="mt-6">
        <Suspense fallback={null}>
          <ProductFilters />
        </Suspense>
      </div>

      {hasError ? (
        <p className="mt-6 text-ink-muted">
          We couldn&apos;t load the products right now. Please try again later.
        </p>
      ) : (
        <>
          <p className="mt-6 text-sm text-ink-muted">
            {products.length} {products.length === 1 ? "product" : "products"} found
          </p>

          {products.length === 0 ? (
            <p className="mt-2 text-ink-muted">
              No products match the selected filters. Try clearing them to see the full catalog.
            </p>
          ) : (
            <div className="mt-4">
              <ProductGrid products={products} />
            </div>
          )}
        </>
      )}
    </main>
  );
}
