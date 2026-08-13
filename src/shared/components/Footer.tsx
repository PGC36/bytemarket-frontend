export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-ink">ByteMarket</p>
        <p className="mt-1 text-sm text-ink-muted">Computer hardware and components store.</p>
        <p className="mt-4 text-xs text-ink-muted">
          © {new Date().getFullYear()} ByteMarket. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
