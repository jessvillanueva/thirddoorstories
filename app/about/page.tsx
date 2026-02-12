import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { Heading, Body } from '@/components/ui/typography';
import Button from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About',
  description: 'Third Door Stories documents the paths schools don\'t teach—microgrants, residencies, and builder communities for 17-30yos questioning default career paths.',
};

export default function AboutPage() {
  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        <div className="max-w-3xl mx-auto">
          {/* Hero */}
          <div className="mb-12">
            <Heading level={1} className="mb-4">
              About Third Door Stories
            </Heading>
            <Heading level={2} className="text-text-secondary font-normal">
              Documenting the paths schools don't teach
            </Heading>
          </div>

          {/* Why This Exists */}
          <section className="mb-12">
            <Heading level={2} className="mb-4">
              What's Actually Worth Solving?
            </Heading>
            <Body className="mb-4">
              The post-high-school question isn't "What major should I choose?" It's "What's worth my life?" 
              Most 17-30 year olds follow the default path: 24 courses → Sauder → Google → LinkedIn optimization. 
              But a growing number feel isolated questioning whether that's the only way.
            </Body>
            <Body className="mb-4">
              The gap isn't information—it's visibility. Real paths exist (microgrants, residencies, hacker houses), 
              but they're invisible unless you stumble onto them. Third Door Stories makes these paths visible.
            </Body>
            <Body>
              This isn't about rejecting traditional paths. It's about knowing alternatives exist—and often fit better.
            </Body>
          </section>

          {/* Mission Statement Callout */}
          <div className="bg-offwhite border-l-4 border-gold p-6 mb-12 rounded-r-lg">
            <Body className="text-lg font-medium italic">
              "Third Door Stories provides perspectives and pathways so 17-30yos realize 24 courses → Sauder → 
              consulting isn't the only answer—and often isn't the right one."
            </Body>
          </div>

          {/* My Path */}
          <section className="mb-12">
            <Heading level={2} className="mb-4">
              How This Started
            </Heading>
            <Body className="mb-4">
              I left traditional school after Grade 10. Not because I hated learning—because I wanted to build things 
              that mattered. I joined The Knowledge Society, got a 1517 Medici Grant, participated in BuildSpace and 
              The Residency. I learned skills, but spent years not knowing what was worth solving—or if I was alone 
              in questioning default paths.
            </Body>
            <Body className="mb-4">
              I'm not the story here. I'm proof the third door works. Third Door Stories exists so others don't spend 
              years feeling like aliens for wanting something different.
            </Body>
            <Body>
              This is independent media. No ads, no sponsors, no corporate agendas. Just real stories about real paths.
            </Body>
          </section>

          {/* Backers */}
          <section className="mb-12">
            <Heading level={2} className="mb-6">
              Backed By
            </Heading>
            
            <div className="space-y-6">
              <div>
                <Heading level={3} className="mb-2">
                  1517 Medici Fund
                </Heading>
                <Body className="text-text-secondary">
                  Grant supporting independent builders and creators who skip or stop out of college to pursue 
                  ambitious projects.
                </Body>
              </div>
              
              <div>
                <Heading level={3} className="mb-2">
                  Delta (The Residency)
                </Heading>
                <Body className="text-text-secondary">
                  Top 20 finalist in Delta cohort—a community of ambitious young founders building meaningful projects.
                </Body>
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="bg-charcoal text-offwhite p-8 rounded-lg text-center">
            <Heading level={2} className="mb-4 text-offwhite">
              Support Independent Storytelling
            </Heading>
            <Body className="mb-6 text-offwhite">
              Every episode costs time, gear, and travel. Your support keeps these stories real.
            </Body>
            <Button href="/support" variant="primary" size="lg">
              Become a Supporter
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
