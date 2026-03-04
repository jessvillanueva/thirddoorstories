// components/ui/email-capture-bar.tsx
'use client';

import Button from '@/components/ui/button';

interface EmailCaptureBarProps {
  onSubmit?: (email: string) => Promise<void> | void;
}

export default function EmailCaptureBar({ onSubmit }: EmailCaptureBarProps) {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = (formData.get('email') as string)?.trim();
    if (!email) return;
    await onSubmit?.(email);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto flex flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        name="email"
        autoComplete="email"
        required
        placeholder="you@example.com"
        className="flex-1 rounded-md border border-border px-3 py-2 text-base md:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      />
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
