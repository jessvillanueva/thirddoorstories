import Container from "@/components/ui/Container";
import VideoCard from "@/components/ui/VideoCard";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import EpisodeCard from "@/components/ui/EpisodeCard";
import Footer from "@/components/layout/Footer";

export default function EpisodeDetailPage() {
  return (
    <Container>
      <section className="mb-8 pt-8">
        <VideoCard label="Pilot Episode" />

        <div className="mt-6 mb-4 flex items-center gap-2 text-[13px] text-text-tertiary">
          <span>Feb 12, 2026</span>
          <span className="opacity-40">·</span>
          <span>18 min</span>
        </div>

        <h1 className="mb-4 text-heading-1-mobile md:text-heading-1">
          Brian Scudamore: The Pilot
        </h1>
        <p className="mb-8 max-w-prose text-text-secondary leading-relaxed">
          How a kid who dropped out of school built a junk empire, and what it
          says about alternative paths. The pilot episode of Third Door Stories,
          filmed and edited in 24 days from cold email to public launch.
        </p>

        <h2 className="mb-3 text-heading-2">How This Story Came Together</h2>
        <p className="mb-8 max-w-prose text-text-secondary leading-relaxed">
          I cold-emailed Brian Scudamore&rsquo;s team on a Tuesday. By Thursday I
          was on a call. Two weeks later I was on set. The whole process — from
          first email to finished edit to public launch — took 24 days. That
          speed matters because it proves the model works.
        </p>

        <Card highlight className="max-w-prose p-6">
          <h3 className="mb-2 text-heading-3">
            Unlock Extended Interview &amp; Director&rsquo;s Commentary
          </h3>
          <p className="mb-4 text-body-sm text-text-secondary">
            Join for $5/month to get early access, extended cuts, and BTS
            content.
          </p>
          <Button href="/support" variant="primary">
            Become a Supporter
          </Button>
        </Card>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-heading-2">More Stories Like This</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <EpisodeCard
            href="/episodes/inside-a-hacker-house"
            season="Season 1"
            duration="Coming soon"
            title="Inside a Hacker House"
            description="What happens when 20 builders live together for three months."
          />
          <EpisodeCard
            href="/episodes/the-microgrant-pipeline"
            season="Season 1"
            duration="Coming soon"
            title="The Microgrant Pipeline"
            description="The invisible funding ecosystem for young builders."
          />
        </div>
      </section>

      <Footer />
    </Container>
  );
}
