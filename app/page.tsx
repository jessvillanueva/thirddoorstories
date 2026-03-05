// app/page.tsx
import type { Metadata } from 'next';
import EmailCaptureBar from '@/components/ui/email-capture-bar';

export const metadata: Metadata = {
  title: 'Third Door Stories',
  description:
    'These paths exist. They’re just invisible unless you stumble onto them. A pilot documentary, Loom pitch, and essays for Emergent Ventures.',
  openGraph: {
    title: 'Third Door Stories',
    description:
      'Pilot episode, Loom pitch, and essays documenting the hidden builder world.',
    url: 'https://thirddoorstories.com',
    images: [
      {
        url: 'https://thirddoorstories.com/og-images/home.jpg',
        width: 1200,
        height: 630,
        alt: 'Third Door Stories',
      },
    ],
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#070707] text-[#F5F5F0]">
      {/* Page frame */}
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-0">

        {/* Top bar */}
        <header className="flex items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-sm border border-white/15 bg-white/5" />
            <span className="text-xs font-semibold tracking-[0.28em] uppercase text-white/60">
              Third Door Stories
            </span>
          </div>
          <span className="text-[11px] text-white/35 tracking-wide">
            Independent media for builders
          </span>
        </header>

        {/* Hero / thesis */}
        <section className="pt-4 pb-10">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#D4A574] mb-4 font-medium">
            Emergent Ventures Proof Hub
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight mb-5 max-w-3xl">
            These paths exist. They’re just invisible unless you stumble onto them.
          </h1>
          <p className="text-sm sm:text-base text-white/65 max-w-2xl leading-relaxed">
            Third Door Stories is a documentary studio following the hidden builder world
            — microgrants, residencies, and hacker houses — so 17–30‑year‑olds see real
            alternatives to the default school‑to‑corporate pipeline.
          </p>
        </section>

        {/* Pilot episode */}
        <section className="pb-10">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#D4A574] font-medium">
              Pilot Episode
            </p>
            <p className="text-[11px] text-white/40">
              Cold email → shoot → edit → launch in 24 days.
            </p>
          </div>

          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/10 shadow-[0_22px_60px_rgba(0,0,0,0.65)]">
            {/* TODO: replace VIDEO_ID with actual YouTube ID */}
            <iframe
              src="https://www.youtube-nocookie.com/embed/VIDEO_ID?rel=0&modestbranding=1&color=white"
              title="Third Door Stories – Pilot Episode"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </section>

        {/* Loom pitch */}
        <section className="pb-12">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#D4A574] font-medium">
              Loom Pitch
            </p>
            <p className="text-[11px] text-white/40">
              2–3 minutes · direct‑to‑camera · raw.
            </p>
          </div>

          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/10 shadow-[0_22px_60px_rgba(0,0,0,0.65)]">
            {/* TODO: replace LOOM_ID with actual Loom embed ID */}
            <iframe
              src="https://www.loom.com/embed/LOOM_ID"
              title="Jess Villanueva – Third Door Stories pitch"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </section>

        {/* Social proof */}
        <section className="pb-12">
          <div className="rounded-xl border border-white/12 bg-white/[0.03] px-5 py-5">
            <p className="text-sm text-white/80 leading-relaxed">
              Backed by{' '}
              <span className="font-semibold text-white">
                1517 Fund (Medici Grant)
              </span>
              .{' '}
              <span className="font-semibold text-white">
                Top 20, The Residency – Delta Chapter II
              </span>{' '}
              (selected from 1,500+ applicants).
            </p>
          </div>
        </section>

        {/* Essays */}
        <section className="pb-14">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#D4A574] mb-6 font-medium">
            From the Studio
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Essay 1 */}
            <a
              href="/essays/therapy-expansion-gen-z"
              className="group block rounded-xl border border-white/12 bg-white/[0.03] px-5 py-5 hover:bg-white/[0.06] hover:border-white/25 transition-all"
              rel="noopener noreferrer"
            >
              <p className="text-[11px] text-white/40 mb-2">8 min read</p>
              <h2 className="text-sm font-semibold text-white mb-2 leading-snug group-hover:text-[#D4A574] transition-colors">
                Why Therapy Expansion Alone Will Never Catch Gen Z in Time
              </h2>
              <p className="text-xs text-white/60 leading-relaxed">
                Argues that scaling clinic‑centric mental health won’t reach most young
                people fast enough — and that environmental modeling through documentary
                is a wider, faster intervention.
              </p>
              <p className="mt-4 text-[11px] text-[#D4A574] font-medium">
                Read essay →
              </p>
            </a>

            {/* Essay 2 */}
            <a
              href="/essays/origins-of-the-underworld"
              className="group block rounded-xl border border-white/12 bg-white/[0.03] px-5 py-5 hover:bg-white/[0.06] hover:border-white/25 transition-all"
              rel="noopener noreferrer"
            >
              <p className="text-[11px] text-white/40 mb-2">10 min read</p>
              <h2 className="text-sm font-semibold text-white mb-2 leading-snug group-hover:text-[#D4A574] transition-colors">
                The Origins of the Underworld: How the Builder Scene Actually Started
              </h2>
              <p className="text-xs text-white/60 leading-relaxed">
                Traces the intellectual and financial infrastructure behind the builder
                scene — from 1517 and Emergent Ventures to buildspace and adjacent
                programs — and maps where Third Door Stories fits.
              </p>
              <p className="mt-4 text-[11px] text-[#D4A574] font-medium">
                Read essay →
              </p>
            </a>
          </div>
        </section>

        {/* Email signup */}
        <section className="pb-16">
          <div className="rounded-xl border border-white/12 bg-white/[0.03] px-5 py-6">
            <p className="text-sm text-white/65 mb-4 max-w-md">
              Get early access to new episodes and essays as the map of third‑door paths
              expands. No spam.
            </p>
            <EmailCaptureBar />
          </div>
        </section>

        {/* Footer */}
        <footer className="pb-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="text-[11px] text-white/35">
            © 2026 Third Door Stories. Independent media for builders.
          </span>
          <a
            href="mailto:jess@thirddoorstories.com"
            className="text-[11px] text-white/45 hover:text-[#D4A574] transition-colors"
          >
            jess@thirddoorstories.com
          </a>
        </footer>
      </div>
    </main>
  );
}
