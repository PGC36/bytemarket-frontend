"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ChangeEvent } from "react";
import { BYTE_MARKET_CATEGORIES } from "@/modules/products/models/product.model";

export function ProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "";
  const hasActiveFilters = Boolean(category || sort);

  function updateParam(key: "category" | "sort", value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function handleCategoryChange(event: ChangeEvent<HTMLSelectElement>) {
    updateParam("category", event.target.value);
  }

  function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
    updateParam("sort", event.target.value);
  }

  function handleClear() {
    router.replace(pathname, { scroll: false });
  }

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <label className="flex flex-col gap-1 text-sm text-ink-secondary">
          Category
          <select
            value={category}
            onChange={handleCategoryChange}
            className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-ink"
          >
            <option value="">All categories</option>
            {BYTE_MARKET_CATEGORIES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-ink-secondary">
          Sort by price
          <select
            value={sort}
            onChange={handleSortChange}
            className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-ink"
          >
            <option value="">Default</option>
            <option value="asc">Price: low to high</option>
            <option value="desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <button
        type="button"
        onClick={handleClear}
        disabled={!hasActiveFilters}
        className="rounded-md border border-border px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        Clear filters
      </button>
    </div>
  );
}
