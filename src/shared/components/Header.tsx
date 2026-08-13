import Link from "next/link";
import type { ReactNode } from "react";

interface HeaderProps {
  cartSlot?: ReactNode;
}

export function Header({ cartSlot }: HeaderProps) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold text-primary">
          ByteMarket
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-ink-secondary md:flex">
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <Link href="/catalog" className="transition-colors hover:text-primary">
            Catalog
          </Link>
        </nav>

        {cartSlot}
      </div>
    </header>
  );
}
