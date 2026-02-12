import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { Heading, Body } from '@/components/ui/typography';
import EpisodesClient from '@/components/episodes/episodesclient';

export const metadata: Metadata = {
  title: 'Episodes | Third Door Stories',
  description: 'Watch documentary episodes about microgrants, residencies, and alternative paths for young builders.',
};

// Mock episodes data
const mockEpisodes = [
  {
    title: 'Pilot: Finding the Third Door',
    synopsis: 'The first episode exploring what happens when you take the unconventional path—through microgrants, residencies, and the hidden builder world.',
    duration: '24 min',
    slug: 'pilot',
    series: 'Series 1',
  },
  {
    title: 'How 1517 Changed Everything',
    synopsis: 'Inside the microgrant that funds college dropouts building ambitious projects.',
    duration: '18 min',
    slug: '1517-fund',
    series: 'Series 1',
  },
  {
    title: 'BuildSpace S5: What I Learned',
    synopsis: 'Shipping projects with 1000+ builders in 6 weeks. Reflections on the experience.',
    duration: '22 min',
    slug: 'buildspace-s5',
    series: 'Series 1',
  },
  {
    title: 'The Residency Model',
    synopsis: 'Why living with other builders accelerates learning more than any course.',
    duration: '20 min',
    slug: 'residency-model',
    series: 'Series 2',
  },
  {
    title: 'Inside The Delta House',
    synopsis: 'A week documenting life at a builder residency in San Francisco.',
    duration: '28 min',
    slug: 'delta-house',
    series: 'Series 2',
  },
  {
    title: 'The Map: 50+ Programs',
    synopsis: 'Every microgrant, residency, and alternative program worth knowing about.',
    duration: '15 min',
    slug: 'the-map',
    series: 'Standalone',
  },
  {
    title: 'Against the Default Path',
    synopsis: 'Why the safest path is often the riskiest choice for young builders.',
    duration: '16 min',
    slug: 'default-path',
    series: 'Standalone',
  },
  {
    title: 'What TKS Got Right',
    synopsis: 'Reflections on 2 years in an alternative education program for ambitious high schoolers.',
    duration: '19 min',
    slug: 'tks-reflections',
    series: 'Series 1',
  },
  {
    title: 'Emergent Ventures: The Story',
    synopsis: 'How Tyler Cowen\'s grant program became a launchpad for unconventional projects.',
    duration: '21 min',
    slug: 'emergent-ventures',
    series: 'Series 2',
  },
];

export default function EpisodesPage() {
  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        {/* Hero Section */}
        <div className="mb-12">
          <Heading level={1} className="mb-4">
            Episodes
          </Heading>
          <Body className="text-text-secondary max-w-2xl">
            Documentary stories about the hidden paths to meaningful work—microgrants, 
            residencies, and builder communities for people questioning the default route.
          </Body>
        </div>

        {/* Episodes Grid with Filters */}
        <EpisodesClient episodes={mockEpisodes} />
      </Container>
    </div>
  );
}
