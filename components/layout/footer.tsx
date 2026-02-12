import Link from 'next/link';
import { Container, Caption } from '@/components/ui';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-offwhite py-12">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-3 text-gold">Content</h4>
            <div className="flex flex-col gap-2">
              <Link href="/episodes" className="text-offwhite hover:text-gold transition-colors">
                Episodes
              </Link>
              <Link href="/essays" className="text-offwhite hover:text-gold transition-colors">
                Essays
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-3 text-gold">Explore</h4>
            <div className="flex flex-col gap-2">
              <Link href="/map" className="text-offwhite hover:text-gold transition-colors">
                Map
              </Link>
              <Link href="/calendar" className="text-offwhite hover:text-gold transition-colors">
                What&apos;s Coming
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-3 text-gold">About</h4>
            <div className="flex flex-col gap-2">
              <Link href="/about" className="text-offwhite hover:text-gold transition-colors">
                About
              </Link>
              <Link href="/support" className="text-offwhite hover:text-gold transition-colors">
                Support
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-3 text-gold">Connect</h4>
            <div className="flex flex-col gap-2">
              <Link href="/collaborate" className="text-offwhite hover:text-gold transition-colors">
                Work With Me
              </Link>
              <Link href="/updates" className="text-offwhite hover:text-gold transition-colors">
                Updates
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-offwhite/20 pt-8 mb-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-6">
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-offwhite hover:text-gold transition-colors">
                YouTube
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-offwhite hover:text-gold transition-colors">
                X
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-offwhite hover:text-gold transition-colors">
                LinkedIn
              </a>
            </div>

            <a href="mailto:jess@thirddoorstories.com" className="text-offwhite hover:text-gold transition-colors">
              jess@thirddoorstories.com
            </a>
          </div>
        </div>

        <Caption className="text-center text-offwhite/60">
          © 2026 Third Door Stories. Independent media for builders.
        </Caption>
      </Container>
    </footer>
  );
}
