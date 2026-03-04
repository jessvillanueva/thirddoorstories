// app/not-found.tsx
import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { Heading, Body } from '@/components/ui/typography';
import Button from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'This Path Doesn’t Exist Yet – Third Door Stories',
  description: 'The page you are looking for is not available.',
};

export default function NotFound() {
  return (
    <div className="py-32 bg-background min-h-screen flex items-center">
      <Container>
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          <Heading level={1} className="mb-4">
            This Path Doesn&apos;t Exist (Yet)
          </Heading>
          <Body className="text-text-secondary mb-10">
            The page you&apos;re looking for isn&apos;t here. Try exploring another path.
          </Body>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <Button href="/" variant="primary" size="lg">
              Go to Homepage
            </Button>
            <Button href="/episodes" variant="secondary" size="lg">
              Browse Episodes
            </Button>
            <Button href="/map" variant="secondary" size="lg">
              Explore the Map
            </Button>
          </div>

          <Body className="text-sm text-text-secondary">
            Still lost?{' '}
            <a
              href="mailto:jess@thirddoorstories.com"
              className="underline hover:text-primary transition-colors"
            >
              Email Jess
            </a>
            .
          </Body>
        </div>
      </Container>
    </div>
  );
}
