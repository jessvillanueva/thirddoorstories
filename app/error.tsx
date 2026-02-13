'use client';

import { useEffect } from 'react';
import Container from '@/components/ui/container';
import { Heading, Body } from '@/components/ui/typography';
import Button from '@/components/ui/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Container>
        <div className="text-center max-w-2xl mx-auto py-16">
          <Heading level={1} className="mb-4">
            Something Went Wrong
          </Heading>
          <Body className="text-text-secondary mb-8">
            We encountered an unexpected error. Please try again or contact us if the problem persists.
          </Body>
          <div className="flex gap-4 justify-center">
            <button
              onClick={reset}
              className="px-6 py-4 text-lg bg-gold text-charcoal font-medium rounded-lg hover:bg-gold/90 transition-all"
            >
              Try Again
            </button>
            <Button href="/" variant="secondary" size="lg">
              Go Home
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
