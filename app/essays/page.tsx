import type { Metadata } from 'next';
import Container from '@/components/ui/Container';
import { Heading, Body, Caption } from '@/components/ui/typography';
import EssayCard from '@/components/essays/essaycard';
import { mockEssays } from '@/lib/mock-data';

export const metadata: Metadata = {
  title: 'Essays',
  description: 'Written maps and deep dives into microgrants, residencies, and third door paths for young builders.',
};

export default function EssaysPage() {
  // Sort by publish date (newest first)
  const sortedEssays = [...mockEssays].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const featuredEssay = sortedEssays.find((essay) => essay.featured);
  const otherEssays = sortedEssays.filter((essay) => !essay.featured);

  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        {/* Hero */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <Heading level={1} className="mb-4">
            Essays & Written Maps
          </Heading>
          <Body className="text-text-secondary text-lg">
            Deep dives into microgrants, residencies, and the hidden paths to meaningful work.
          </Body>
        </div>

        {/* Featured Essay (if exists) */}
        {featuredEssay && (
          <div className="mb-12">
            <div className="mb-4">
              <Caption className="text-gold font-bold uppercase tracking-wide">
                Featured
              </Caption>
            </div>
            <EssayCard essay={featuredEssay} />
          </div>
        )}

        {/* All Essays Grid */}
        {otherEssays.length > 0 && (
          <div>
            <Heading level={2} className="mb-6">
              All Essays
            </Heading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherEssays.map((essay) => (
                <EssayCard key={essay.id} essay={essay} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
