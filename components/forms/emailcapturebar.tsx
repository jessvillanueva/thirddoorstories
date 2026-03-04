// components/forms/emailcapturebar.tsx
'use client';

import Button from '@/components/ui/button';
import { Caption } from '@/components/ui/typography';

export default function EmailCaptureBar() {
  return (
    <form className="w-full max-w-xl mx-auto flex flex-col gap-3 sm:flex-row">
      <div className="flex-1">
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-md border border-border px-3 py-2 text-base md:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
        {/* remove id prop from Caption to match its type */}
        <Caption className="mt-1 text-text-secondary">
          Get early access to new stories and the map.
        </Caption>
      </div>
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full sm:w-auto justify-center"
      >
        Join the list
      </Button>
    </form>
  );
}
