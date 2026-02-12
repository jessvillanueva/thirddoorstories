'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Container, Heading, Button } from '@/components/ui';
import MobileNav from './mobilenav'; 


export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-offwhite shadow-sm">
        <Container>
          <nav className="flex items-center justify-between h-20">
            <Link href="/">
              <Heading level={3}>Third Door Stories</Heading>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link href="/episodes" className="text-charcoal hover:text-gold transition-colors">
                Episodes
              </Link>
              <Link href="/map" className="text-charcoal hover:text-gold transition-colors">
                Map
              </Link>
              <Link href="/calendar" className="text-charcoal hover:text-gold transition-colors">
                What&apos;s Coming
              </Link>
              <Link href="/about" className="text-charcoal hover:text-gold transition-colors">
                About
              </Link>
              <Button href="/support" variant="primary" size="sm">
                Support
              </Button>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <svg
                className="w-6 h-6 text-charcoal"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </nav>
        </Container>
      </header>

      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
