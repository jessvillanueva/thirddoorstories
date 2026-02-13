'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Episodes', href: '/episodes' },
  { label: 'Essays', href: '/essays' },
  { label: 'Map', href: '/map' },
  { label: 'About', href: '/about' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-offwhite border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-xl text-charcoal hover:text-gold transition-colors">
            Third Door Stories
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-base font-medium transition-colors',
                  isActive(item.href)
                    ? 'text-charcoal border-b-2 border-gold'
                    : 'text-text-secondary hover:text-charcoal'
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button href="/support" variant="primary" size="sm">
              Support
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-charcoal hover:text-gold transition-colors"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-offwhite border-t border-border">
          <nav className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'block py-2 px-3 rounded-lg text-base font-medium transition-colors',
                  isActive(item.href)
                    ? 'bg-gold text-charcoal'
                    : 'text-text-secondary hover:bg-background'
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button 
              href="/support" 
              variant="primary" 
              size="md" 
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Support
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
