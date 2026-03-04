import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { Heading, Body } from '@/components/ui/typography';

export const metadata: Metadata = {
  title: 'About – Third Door Stories',
  description:
    'Why Third Door Stories exists and who is behind the camera at Third Door Stories.',
};

export default function AboutPage() {
  return (
    <div className="py-16 min-h-screen">
      <Container>
        <Heading level={1} className="mb-4">
          About Third Door Stories
        </Heading>
        <Body className="text-text-secondary max-w-2xl">
          Third Door Stories documents builders taking unconventional paths:
          microgrants, residencies, hacker houses, and everything in between.
        </Body>
      </Container>
    </div>
  );
}
