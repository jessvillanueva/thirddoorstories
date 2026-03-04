// components/layout/header.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '@/components/ui/button';
import clsx from 'clsx';

const NAV_ITEMS = [
  { href: '/episodes', label: 'Episodes' },
  { href: '/map', label: 'Map' },
  { href: '/about', label: 'About' },
  { href: '/support', label: 'Support' },
];

export default function Header() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  function openMobile() {
    setIsMobileOpen(true);
  }

  function closeMobile() {
    setIsMobileOpen(false);
  }

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]); // scroll lock while mobile nav open [web:289][web:294]

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-base font-semibold tracking-tight">
            Third Door Stories
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'text-sm transition-colors',
                  isActive
                    ? 'text-text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Button href="/support" variant="primary" size="sm">
            Become a Supporter
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileOpen}
          onClick={isMobileOpen ? closeMobile : openMobile}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1.5">
            <span
              className={clsx(
                'block h-0.5 w-5 bg-text-primary transition-transform',
                isMobileOpen && 'translate-y-1.5 rotate-45'
              )}
            />
            <span
              className={clsx(
                'block h-0.5 w-5 bg-text-primary transition-opacity',
                isMobileOpen && 'opacity-0'
              )}
            />
            <span
              className={clsx(
                'block h-0.5 w-5 bg-text-primary transition-transform',
                isMobileOpen && '-translate-y-1.5 -rotate-45'
              )}
            />
          </div>
        </button>
      </div>

      {/* Mobile nav overlay */}
      {isMobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            aria-hidden="true"
            onClick={closeMobile}
          />

          <nav
            className="fixed inset-y-0 right-0 z-50 w-72 max-w-full transform bg-background border-l border-border shadow-xl transition-transform duration-300 ease-out md:hidden flex flex-col"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <Link href="/" onClick={closeMobile}>
                <span className="text-base font-semibold tracking-tight">
                  Third Door Stories
                </span>
              </Link>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-full"
                aria-label="Close navigation menu"
                onClick={closeMobile}
              >
                <span className="sr-only">Close menu</span>
                <span className="block h-0.5 w-5 rotate-45 bg-text-primary" />
                <span className="block h-0.5 w-5 -rotate-45 bg-text-primary -mt-1" />
              </button>
            </div>

            <div className="flex-1 px-4 py-4 space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobile}
                    className={clsx(
                      'block rounded-md px-3 py-3 text-base',
                      isActive
                        ? 'bg-offwhite text-text-primary'
                        : 'text-text-secondary hover:bg-offwhite hover:text-text-primary'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="px-4 pb-6">
              <Button
                href="/support"
                variant="primary"
                size="lg"
                className="w-full justify-center"
              >
                Become a Supporter
              </Button>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
