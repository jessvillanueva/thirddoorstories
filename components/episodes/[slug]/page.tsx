import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';
import YouTubeEmbed from '@/components/episodes/youtubeembed';
import EpisodeCard from '@/components/episodes/episodecard';
import { mockEpisodes } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return mockEpisodes.map((episode) => ({
    slug: episode.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const episode = mockEpisodes.find((ep) => ep.slug === params.slug);

  if (!episode) {
    return {
      title: 'Episode Not Found',
    };
  }

  return {
    title: `${episode.title} | Third Door Stories`,
    description: episode.synopsis,
  };
}

export default function EpisodePage({ params }: PageProps) {
  const episode = mockEpisodes.find((ep) => ep.slug === params.slug);

  if (!episode) {
    notFound();
  }

  // Get related episodes (same series, excluding current)
  const relatedEpisodes = mockEpisodes
    .filter((ep) => ep.series === episode.series && ep.id !== episode.id)
    .slice(0, 3);

  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        {/* Video Section */}
        <div className="mb-8">
          <YouTubeEmbed 
            videoUrl={episode.youtubeUrl} 
            title={episode.title} 
          />
        </div>

        {/* Episode Info */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            {episode.series && (
              <Caption className="bg-gold text-charcoal px-3 py-1 rounded-full font-bold">
                {episode.series}
              </Caption>
            )}
            <Caption className="text-text-secondary">
              {formatDate(episode.publishedAt)} • {episode.duration}
            </Caption>
          </div>

          <Heading level={1} className="mb-4">
            {episode.title}
          </Heading>

          <Body className="text-text-secondary mb-6">
            {episode.description}
          </Body>

          {episode.tags && episode.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {episode.tags.map((tag) => (
                <Caption
                  key={tag}
                  className="bg-offwhite text-text-secondary px-3 py-1 rounded-full border border-border"
                >
                  {tag}
                </Caption>
              ))}
            </div>
          )}
        </div>

        {/* Map Notes */}
        {episode.mapNotes && (
          <div className="mb-12 p-6 bg-offwhite rounded-lg border border-border">
            <Heading level={3} className="mb-3">
              Programs Mentioned
            </Heading>
            <Body className="text-text-secondary">{episode.mapNotes}</Body>
          </div>
        )}

        {/* BTS Notes */}
        {episode.btsNotes && (
          <div className="mb-12 p-6 bg-gold/10 rounded-lg border border-gold/20">
            <Heading level={3} className="mb-3">
              Behind the Scenes
            </Heading>
            <Body className="text-text-secondary">{episode.btsNotes}</Body>
          </div>
        )}

        {/* Patreon CTA */}
        <div className="mb-12 p-8 bg-charcoal text-offwhite rounded-lg text-center">
          <Heading level={2} className="text-offwhite mb-4">
            Want More Like This?
          </Heading>
          <Body className="text-offwhite/80 mb-6 max-w-2xl mx-auto">
            Support Third Door Stories on Patreon to get early access, behind-the-scenes content, and help shape future episodes.
          </Body>
          <Button href="/support" variant="primary" size="lg">
            Support on Patreon
          </Button>
        </div>

        {/* Related Episodes */}
        {relatedEpisodes.length > 0 && (
          <div>
            <Heading level={2} className="mb-6">
              More from {episode.series}
            </Heading>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedEpisodes.map((ep) => (
                <EpisodeCard
                  key={ep.id}
                  title={ep.title}
                  synopsis={ep.synopsis}
                  duration={ep.duration}
                  slug={ep.slug}
                  series={ep.series}
                />
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
