import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <Container>
      <section className="pt-12">
        <p className="overline mb-3">About Third Door Stories</p>
        <h1 className="mb-6 text-heading-1-mobile md:text-heading-1">
          I left school to make this.
        </h1>
        <p className="mb-5 max-w-prose text-text-secondary leading-relaxed">
          I&rsquo;m Jess Villanueva, an 18-year-old filmmaker from Vancouver. I
          left traditional education after Grade 10 because I found the builder
          world — microgrants, residencies, hacker houses — and realized{" "}
          <strong className="text-text-primary">
            these paths exist, they&rsquo;re just invisible unless you stumble
            onto them.
          </strong>
        </p>
        <p className="mb-8 max-w-prose text-text-secondary leading-relaxed">
          Third Door Stories exists to make those paths visible. It&rsquo;s an
          independent documentary studio documenting unconventional career paths
          for 17–30 year olds who suspect the default route isn&rsquo;t the only
          one.
        </p>
      </section>

      <section className="py-8">
        <h2 className="mb-4 text-heading-2">Why This Exists</h2>
        <p className="mb-5 max-w-prose text-text-secondary leading-relaxed">
          The mainstream career narrative has three options: college, trades, or
          hustle culture. But there&rsquo;s a{" "}
          <strong className="text-text-primary">fourth path</strong> — a hidden
          ecosystem of programs, grants, and communities that help young people
          build real things without following the default route.
        </p>
        <p className="mb-5 max-w-prose text-text-secondary leading-relaxed">
          Most 17-year-olds don&rsquo;t know about Emergent Ventures, 1517 Fund,
          buildspace, or any of the hacker houses and residencies that quietly
          incubate the next generation of builders. Third Door Stories makes
          those paths findable.
        </p>
      </section>

      <section className="py-8">
        <h2 className="mb-4 text-heading-2">Backed By</h2>
        <div className="mb-12 flex flex-wrap gap-4">
          <div className="rounded-card border border-border-subtle bg-surface px-5 py-3 text-[13px] font-semibold text-text-secondary">
            1517 Fund (Medici Grant)
          </div>
          <div className="rounded-card border border-border-subtle bg-surface px-5 py-3 text-[13px] font-semibold text-text-secondary">
            The Residency – Delta Ch. II (Top 20)
          </div>
        </div>
      </section>

      <section className="mb-12">
        <Button href="/support" variant="primary" size="lg">
          Support the Studio
        </Button>
      </section>

      <Footer />
    </Container>
  );
}
