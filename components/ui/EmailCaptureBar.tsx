"use client";

import { useState, FormEvent } from "react";
import Card from "./Card";
import Button from "./Button";

interface EmailCaptureBarProps {
  heading?: string;
}

export default function EmailCaptureBar({
  heading = "Get early access to new episodes and essays as the map of third-door paths expands. No spam.",
}: EmailCaptureBarProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    // TODO: wire to ConvertKit API
    setStatus("success");
  }

  if (status === "success") {
    return (
      <Card className="p-6">
        <p className="text-body-sm text-gold">
          Thanks! Check your email to confirm your subscription.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <p className="mb-4 text-body-sm text-text-secondary">{heading}</p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
          className="flex-1 rounded-input border border-border-subtle bg-[rgba(255,255,255,0.08)] px-3.5 py-2.5 text-[16px] text-text-primary placeholder:text-text-tertiary outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/20"
        />
        <Button type="submit" variant="primary">
          Join the list
        </Button>
      </form>
      {status === "error" && (
        <p className="mt-2 text-body-sm text-error">
          Oops, something went wrong. Try again?
        </p>
      )}
    </Card>
  );
}
