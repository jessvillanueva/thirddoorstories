'use client';

import Link from 'next/link';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="absolute right-0 top-0 h-full w-80 bg-offwhite shadow-xl p-6">
        <button onClick={onClose} className="absolute top-4 right-4 p-2" aria-label="Close menu">
          <svg
            className="w-6 h-6 text-charcoal"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <nav className="flex flex-col gap-4 mt-12">
          <Link href="/episodes" onClick={onClose} className="text-lg text-charcoal hover:text-gold transition-colors">
            Episodes
          </Link>
          <Link href="/map" onClick={onClose} className="text-lg text-charcoal hover:text-gold transition-colors">
            Map
          </Link>
          <Link href="/calendar" onClick={onClose} className="text-lg text-charcoal hover:text-gold transition-colors">
            What&apos;s Coming
          </Link>
          <Link href="/about" onClick={onClose} className="text-lg text-charcoal hover:text-gold transition-colors">
            About
          </Link>
          <Link href="/support" onClick={onClose} className="text-lg text-gold font-bold hover:text-gold/80 transition-colors">
            Support
          </Link>
        </nav>
      </div>
    </div>
  );
}
