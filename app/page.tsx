import type { Metadata } from 'next';
import Hero from '@/components/home/hero';
import CredibilityBar from '@/components/home/credibilitybar';
import FeaturedCard from '@/components/home/featuredcard';
import ContentGrid from '@/components/home/contentgrid';
import EmailCaptureBar from '@/components/home/emailcapturebar';

export const metadata: Metadata = {
  title: 'Third Door Stories | Independent Media for Builders',
  description: 'Documentary media exploring microgrants, residencies, and alternative paths for young builders. For 17-30 deciding what\'s worth building.',
};

// Mock data
const mockFeaturedEpisode = {
  title: 'Pilot: Finding the Third Door',
  description: 'The first episode exploring what happens when you take the unconventional path—through microgrants, residencies, and the hidden builder world.',
  type: 'episode' as const,
  href: '/episodes/pilot',
};

const mockContentItems = [
  {
    title: 'How 1517 Changed Everything',
    description: 'Inside the microgrant that funds college dropouts building ambitious projects.',
    type: 'episode' as const,
    href: '/episodes/1517',
  },
  {
    title: 'The Residency Model',
    description: 'Why living with other builders accelerates your learning more than any course.',
    type: 'essay' as const,
    href: '/essays/residency-model',
  },
  {
    title: 'BuildSpace S5 Retrospective',
    description: 'What I learned shipping projects with 1000+ other builders in 6 weeks.',
    type: 'episode' as const,
    href: '/episodes/buildspace',
  },
  {
    title: 'Against the Default Path',
    description: 'Why the safest path is often the riskiest choice for young builders.',
    type: 'essay' as const,
    href: '/essays/default-path',
  },
  {
    title: 'The Map: 50 Programs',
    description: 'Every microgrant, residency, and alternative program I could find.',
    type: 'episode' as const,
    href: '/episodes/the-map',
  },
  {
    title: 'What TKS Got Right',
    description: 'Reflections on 2 years in an alternative education program.',
    type: 'essay' as const,
    href: '/essays/tks-reflections',
  },
];

export default function Home() {
  return (
    <div>
      <Hero />
      <CredibilityBar />
      <FeaturedCard {...mockFeaturedEpisode} />
      <ContentGrid items={mockContentItems} />
      <EmailCaptureBar />
    </div>
  );
}
