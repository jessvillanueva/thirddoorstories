// app/episodes/[slug]/page.tsx
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';
import EpisodeCard from '@/components/episodes/episodecard';
import { mockEpisodes } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';
import { generateVideoSchema } from '@/lib/structured-data';

interface PageProps {
  params: { slug: string };
}

type Episode = (typeof mockEpisodes)[number];

export async function generateStaticParams() {
  return mockEpisodes.map((episode) => ({
    slug: episode.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const episode = mockEpisodes.find((e) => e.slug === params.slug);

  if (!episode) {
    return {
      title: 'Episode Not Found',
    };
  }

  const title = episode.title ?? 'Episode';
  const description =
    episode.description ??
    'Documentary episode from Third Door Stories about unconventional paths.';

  const imageUrl =
    episode.thumbnailUrl ??
    'https://thirddoorstories.com/og-images/episodes.jpg';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'video.other',
      url: `https://thirddoorstories.com/episodes/${episode.slug}`,
      images: [
        {
          url: imageUrl,
          width: 1920,
          height: 1080,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default function EpisodePage({ params }: PageProps) {
  const episode = mockEpisodes.find((e) => e.slug === params.slug);

  if (!episode) {
    notFound();
  }

  const currentEpisode = episode as Episode;

  const relatedEpisodes: Episode[] = mockEpisodes
    .filter(
      (e) =>
        e.id !== currentEpisode.id && e.series === currentEpisode.series
    )
    .slice(0, 2);

  const videoSchema = generateVideoSchema(currentEpisode);

  const youtubeId =
    (currentEpisode as unknown as { youtubeId?: string }).youtubeId ??
    (currentEpisode as unknown as { videoUrl?: string }).videoUrl ??
    '';

  const iframeSrc = youtubeId
    ? `https://www.youtube-nocookie.com/embed/${youtubeId}`
    : '';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />
      <div className="py-16 bg-background min-h-screen">
        <Container>
          {/* Video Player */}
          <div className="relative w-full aspect-video overflow-hidden rounded-lg mb-8">
            {iframeSrc ? (
              <iframe
                src={iframeSrc}
                title={
                  currentEpisode.title
                    ? `Video: ${currentEpisode.title}`
                    : 'Episode video player'
                }
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full bg-offwhite text-text-secondary">
                Video coming soon.
              </div>
            )}
          </div>

          {/* Episode Info */}
          <article className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              {currentEpisode.publishedAt && (
                <Caption className="text-text-secondary">
                  {formatDate(currentEpisode.publishedAt)}
                </Caption>
              )}
              <span className="text-text-secondary">•</span>
              {currentEpisode.duration && (
                <Caption className="text-text-secondary">
                  {currentEpisode.duration}
                </Caption>
              )}
            </div>

            <Heading level={1} className="mb-6">
              {currentEpisode.title}
            </Heading>

            {currentEpisode.description && (
              <Body className="mb-8 leading-relaxed text-text-secondary">
                {currentEpisode.description}
              </Body>
            )}

            {/* BTS Notes */}
            {currentEpisode.btsNotes && (
              <section className="mt-12 mb-12">
                <Heading level={2} className="mb-4">
                  How This Story Came Together
                </Heading>
                <Body className="leading-relaxed whitespace-pre-line">
                  {currentEpisode.btsNotes}
                </Body>
              </section>
            )}

            {/* Patreon CTA */}
            <section
              aria-label="Support Third Door Stories for extended episode content"
              className="bg-offwhite border-2 border-border p-8 rounded-lg mb-12"
            >
              <Heading level={3} className="mb-4">
                Unlock Extended Interview &amp; Director&apos;s Commentary
              </Heading>
              <Body className="text-text-secondary mb-6">
                Join for $5/month to get early access, extended cuts, and BTS
                content.
              </Body>
              <Button href="/support" variant="primary" size="lg">
                Become a Supporter
              </Button>
            </section>
          </article>

          {/* Related Episodes */}
          {relatedEpisodes.length > 0 && (
            <section
              className="max-w-6xl mx-auto mt-16"
              aria-label="More episodes in this series"
            >
              <Heading level={2} className="mb-8">
                More Stories Like This
              </Heading>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedEpisodes.map((ep) => (
                  <EpisodeCard key={ep.id} {...ep} />
                ))}
              </div>
            </section>
          )}
        </Container>
      </div>
    </>
  );
}
