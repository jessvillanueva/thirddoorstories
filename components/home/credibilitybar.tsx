import Container from '@/components/ui/container';
import { Caption } from '@/components/ui/typography';

export default function CredibilityBar() {
  return (
    <section className="py-8 bg-offwhite border-y border-border">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <Caption className="text-text-secondary">Backed by</Caption>
          
          <div className="flex items-center gap-8">
            {/* 1517 Fund Placeholder */}
            <a
              href="https://www.1517fund.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-100 opacity-60"
            >
              <div className="px-6 py-3 border-2 border-charcoal/20 rounded-lg font-bold text-charcoal">
                1517 Fund
              </div>
            </a>
            
            {/* Delta Placeholder */}
            <a
              href="https://www.delta.io"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-100 opacity-60"
            >
              <div className="px-6 py-3 border-2 border-charcoal/20 rounded-lg font-bold text-charcoal">
                Delta
              </div>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
