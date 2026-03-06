import Container from "@/components/ui/Container";
import VideoCard from "@/components/ui/VideoCard";
import EssayCard from "@/components/ui/EssayCard";
import EmailCaptureBar from "@/components/ui/EmailCaptureBar";
import Card from "@/components/ui/Card";
import Footer from "@/components/layout/Footer";

const PILOT_YOUTUBE_ID = "YOUR_YOUTUBE_ID";
const LOOM_ID = "YOUR_LOOM_ID";

export default function HomePage() {
  return (
    <main className="pt-24 pb-16">
      <Container>
        {/* ── Hero ── */}
        <section className="pb-12">
          <p className="overline mb-4 text-text-tertiary">
            Third Door Stories • Emergent Ventures Proof Hub
          </p>

          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-[720px] space-y-4">
              <h1 className="text-heading-1-mobile md:text-heading-1 text-text-primary tracking-tight">
                These paths exist. They&rsquo;re just invisible unless you
                stumble onto them.
              </h1>
              <p className="max-w-[580px] text-body-lg text-text-secondary">
                Third Door Stories is a documentary studio following the hidden
                builder world—microgrants, residencies, and hacker houses—so
                17–30 year olds see real alternatives to the default pipeline.
              </p>
            </div>

            <div className="space-y-3 text-right md:text-left">
              <p className="overline--muted">Pilot episode</p>
              <p className="text-body-sm text-text-secondary">
                Cold email → shoot → edit → launch in 24 days.
              </p>
              <p className="text-body-sm text-text-tertiary">
                2–3 minutes • direct‑to‑camera • raw.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="mb-10 border-t border-border-subtle" />

        {/* ── Pilot & Loom row ── */}
        <section className="mb-14 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
          <VideoCard
            embedUrl={`https://www.youtube-nocookie.com/embed/${PILOT_YOUTUBE_ID}`}
            label="Pilot episode"
            caption="Cold email → shoot → edit → launch in 24 days."
          />

          <div className="space-y-6">
            <VideoCard
              embedUrl={`https://www.loom.com/embed/${LOOM_ID}`}
              label="Loom pitch"
              caption="2–3 minutes · direct-to-camera · raw."
            />
            <Card className="border border-border-subtle bg-surface p-5 shadow-card">
              <p className="text-[15px] leading-relaxed text-text-secondary">
                Backed by{" "}
                <span className="font-semibold text-text-primary">
                  1517 Fund (Medici Grant)
                </span>
                .{" "}
                <span className="font-semibold text-text-primary">
                  Top 20, The Residency – Delta Chapter II
                </span>{" "}
                (selected from 1,500+ applicants).
              </p>
            </Card>
          </div>
        </section>

        {/* ── Essays ── */}
        <section className="mb-14">
          <p className="overline mb-4">From the studio</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <EssayCard
              href="/essays/therapy-expansion"
              readTime="8 min read"
              title="Why Therapy Expansion Alone Will Never Catch Gen Z in Time"
              thesis="Argues that scaling clinic-centric mental health won't reach most young people fast enough — and that environmental modeling through documentary is a wider, faster intervention."
            />
            <EssayCard
              href="/essays/origins-underworld"
              readTime="10 min read"
              title="The Origins of the Underworld: How the Builder Scene Actually Started"
              thesis="Traces the intellectual and financial infrastructure behind the builder scene — from 1517 and Emergent Ventures to buildspace and adjacent programs."
            />
          </div>
        </section>

        {/* ── Email Capture ── */}
        <section className="mb-10">
          <EmailCaptureBar />
        </section>

        <Footer />
      </Container>
    </main>
  );
}
