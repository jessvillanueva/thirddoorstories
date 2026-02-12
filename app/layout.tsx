import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Third Door Stories',
    template: '%s | Third Door Stories',
  },
  description: 'Documenting the hidden paths to meaningful work—microgrants, residencies, and builder communities for 17-30yos questioning default career paths.',
  keywords: ['microgrants', 'residencies', 'alternative to college', 'hacker houses', 'third door', 'independent learning', 'builders'],
  authors: [{ name: 'Jess Villanueva' }],
  creator: 'Jess Villanueva',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://thirddoorstories.com',
    title: 'Third Door Stories',
    description: 'Documenting the hidden paths to meaningful work—microgrants, residencies, and builder communities.',
    siteName: 'Third Door Stories',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Third Door Stories',
    description: 'Documenting the hidden paths to meaningful work—microgrants, residencies, and builder communities.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isProduction = process.env.NODE_ENV === 'production';
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  return (
    <html lang="en" className={inter.variable}>
      <head>
        {isProduction && plausibleDomain && (
          <script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
          />
        )}
      </head>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
