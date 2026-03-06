// app/error.tsx
'use client';

import { useEffect } from 'react';
import Container from '@/components/ui/Container';
import { Heading, Body } from '@/components/ui/typography';
import Button from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', {
      message: error.message,
      digest: error.digest,
      stack: error.stack,
      timestamp: new Date().toISOString(),
    });
  }, [error]);

  return (
    <div className="py-32 bg-background min-h-screen flex items-center">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <Heading level={1} className="mb-4">
            Something Went Wrong
          </Heading>
          <Body className="text-text-secondary mb-8">
            We&apos;re working on it. Try again, or reach out if this keeps happening.
          </Body>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button onClick={reset} variant="primary" size="lg">
              Try Again
            </Button>
            <Button href="/" variant="secondary" size="lg">
              Go Home
            </Button>
            <Button
              href="mailto:jess@thirddoorstories.com?subject=Site%20Error%20Report"
              variant="ghost"
              size="lg"
            >
              Email Support
            </Button>
          </div>

          {/* Optional dev-only details */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-left max-w-2xl mx-auto overflow-x-auto">
              <p className="text-sm font-mono text-red-800 mb-2">
                <strong>Error details (dev only):</strong>
              </p>
              <p className="text-xs font-mono text-red-700 break-all">
                {error.message}
              </p>
              {error.digest && (
                <p className="text-xs font-mono text-red-600 mt-2">
                  Digest: {error.digest}
                </p>
              )}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
