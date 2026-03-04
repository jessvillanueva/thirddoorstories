import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';
import TierTable from '@/components/support/tiertable';

export const metadata: Metadata = {
  title: 'Support – Third Door Stories',
  description:
    'Support independent documentary storytelling about unconventional paths.',
};

export default function SupportPage() {
  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="mb-12 text-center">
            <Heading level={1} className="mb-4">
              Support Third Door Stories
            </Heading>
            <Heading level={2} className="text-text-secondary font-normal">
              Independent media. No ads, no fluff. Your support keeps these
              stories real.
            </Heading>
          </div>

          {/* Why Support Matters */}
          <section className="mb-12">
            <Body className="text-lg mb-4">
              Every episode costs time, gear, and travel. Patreon supporters
              make this sustainable.
            </Body>
            <Body className="text-lg">
              You&apos;re not just funding videos&mdash;you&apos;re building
              infrastructure for young people questioning default paths.
            </Body>
          </section>

          {/* Tier Table */}
          <section className="mb-12">
            <Heading level={2} className="mb-6 text-center">
              Membership Tiers
            </Heading>
            <TierTable />
          </section>

          {/* CTAs */}
          <div className="space-y-4">
            <Button
              href="https://patreon.com/thirddoorstories"
              variant="primary"
              size="lg"
              className="w-full"
            >
              Become a Supporter on Patreon →
            </Button>

            <div className="text-center">
              <Caption className="text-text-secondary">
                Or join as a free member to get email updates
              </Caption>
            </div>
          </div>

          {/* Locked Preview Tease */}
          <div className="mt-12 bg-charcoal text-offwhite p-8 rounded-lg">
            <Heading level={3} className="mb-4 text-offwhite">
              Unlock Extended Content
            </Heading>
            <Body className="mb-6 text-offwhite">
              Supporters get access to extended interviews, behind-the-scenes
              notes, director commentary, and early access to new episodes.
              Join to support independent media and unlock exclusive content.
            </Body>
            <Caption className="text-gold italic">
              &quot;This extended interview with the 1517 Medici recipient is
              for supporters only.&quot;
            </Caption>
          </div>
        </div>
      </Container>
    </div>
  );
}
