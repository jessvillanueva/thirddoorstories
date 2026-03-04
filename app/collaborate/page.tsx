import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Work With Me',
  description:
    'Commissioned documentaries, filmmaking services, and story inquiries for Third Door Stories.',
};

export default function CollaboratePage() {
  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        <div className="max-w-3xl mx-auto">
          {/* Hero */}
          <div className="mb-12">
            <Heading level={1} className="mb-4">
              Work With Third Door Stories
            </Heading>
            <Heading level={2} className="text-text-secondary font-normal">
              Commissions, collaborations, and story inquiries
            </Heading>
          </div>

          {/* Services Offered */}
          <section className="mb-12 space-y-8">
            <div>
              <Heading level={2} className="mb-3">
                Commissioned Documentaries
              </Heading>
              <Body className="mb-3">
                Short-form or feature documentaries for mission-aligned
                organizations&mdash;residencies, microgrant funds, alternative
                education programs, and builder communities.
              </Body>
              <Body className="text-text-secondary italic">
                I only work with organizations aligned with Third Door values:
                no corporate BS, no hollow &quot;innovation&quot; messaging.
                Real stories about real paths.
              </Body>
            </div>

            <div>
              <Heading level={2} className="mb-3">
                Filmmaking &amp; Video Services
              </Heading>
              <Body>
                Available for weddings, events, brand stories, product
                launches, video editing and post-production, and YouTube
                thumbnail design.
              </Body>
            </div>

            <div>
              <Heading level={2} className="mb-3">
                Speaking
              </Heading>
              <Body className="mb-2">
                Topics: alternative paths, storytelling, youth development, and
                independent media.
              </Body>
              <Body className="text-text-secondary">
                Audiences: schools, conferences, residencies, accelerators, and
                builder communities.
              </Body>
            </div>
          </section>

          {/* For Story Subjects */}
          <div className="bg-offwhite border-2 border-border p-8 rounded-lg mb-12">
            <Heading level={2} className="mb-4">
              Want to Be Featured?
            </Heading>
            <Body className="mb-6">
              Are you a builder, microgrant recipient, residency alumni, or
              running a hacker house? Or know someone who should be featured?
              I&apos;m always looking for compelling stories about
              unconventional paths.
            </Body>
            <Button
              href="https://tally.so/r/placeholder"
              variant="primary"
              size="lg"
            >
              Submit Your Story &rarr;
            </Button>
          </div>

          {/* Contact */}
          <section>
            <Heading level={2} className="mb-4">
              Get In Touch
            </Heading>
            <Body className="mb-4">
              <strong>Email:</strong>{' '}
              <a
                href="mailto:jess@thirddoorstories.com"
                className="text-primary hover:underline"
              >
                jess@thirddoorstories.com
              </a>
            </Body>
            <Caption className="text-text-secondary">
              For collaboration inquiries, please include: (1) what you&apos;re
              looking for, (2) timeline, (3) budget (if applicable).
            </Caption>
          </section>
        </div>
      </Container>
    </div>
  );
}
