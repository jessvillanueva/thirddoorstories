// components/ui/email-capture-bar.tsx
'use client';

export default function EmailCaptureBar() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = (formData.get('email') as string)?.trim();
    if (!email) return;
    // TODO: wire to ConvertKit or your API
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        name="email"
        autoComplete="email"
        required
        placeholder="you@example.com"
        className="flex-1 rounded-md bg-white/8 border border-white/18 px-3 py-2.5 text-sm sm:text-base text-[#F5F5F0] placeholder:text-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574]"
      />
      <button
        type="submit"
        className="w-full sm:w-auto rounded-md bg-[#D4A574] text-[#111111] px-5 py-2.5 text-sm font-semibold tracking-wide hover:bg-[#c7925f] transition-colors"
      >
        Join the list
      </button>
    </form>
  );
}
