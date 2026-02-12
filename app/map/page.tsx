import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { Heading, Body, Caption } from '@/components/ui/typography';
import MapClient from '@/components/map/mapclient';
import { mockMapEntries } from '@/lib/mock-data';

export const metadata: Metadata = {
  title: 'Third Door Map | Programs & Opportunities',
  description: 'A curated directory of microgrants, residencies, fellowships, and alternative programs for young builders.',
};

export default function MapPage() {
  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        {/* Hero Section */}
        <div className="mb-12">
          <Heading level={1} className="mb-4">
            The Third Door Map
          </Heading>
          <Body className="text-text-secondary max-w-2xl mb-4">
            A curated directory of microgrants, residencies, fellowships, and alternative 
            programs for young people building ambitious projects outside traditional paths.
          </Body>
          <Caption className="text-text-secondary italic">
            Inspired by conversations with dozens of builders who found these hidden doors.
          </Caption>
        </div>

        {/* Map Grid with Filters */}
        <MapClient entries={mockMapEntries} />
      </Container>
    </div>
  );
}
