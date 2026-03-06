"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border-subtle bg-canvas/85 backdrop-blur-md">
      {/* TEMP TEST BAR – you can delete later */}
      <div className="bg-gold text-black px-4 py-2 text-sm text-center">
        Tailwind color test – this bar should be gold.
      </div>

      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-3 md:px-8 md:py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-heading-3 font-semibold tracking-tight text-text-primary">
            Third Door Stories
          </span>
        </Link>

        <nav className="flex items-center gap-4 text-body-sm text-text-secondary">
          <Link href="/episodes" className="hover:text-text-primary">
            Episodes
          </Link>
          <Link href="/essays" className="hover:text-text-primary">
            Essays
          </Link>
          <Link href="/about" className="hover:text-text-primary">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
