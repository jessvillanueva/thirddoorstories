// app/episodes/page.tsx
import Container from '@/components/ui/container';
import { Heading, Body } from '@/components/ui/typography';
import EpisodeCard from '@/components/episodes/episodecard';
import EmptyState from '@/components/ui/empty-state';
import { mockEpisodes } from '@/lib/mock-data';

export default function EpisodesPage() {
  const episodes = mockEpisodes;

  if (!episodes || episodes.length === 0) {
    return (
      <div className="py-16 bg-background min-h-screen">
        <Container>
          <Heading level={1} className="mb-6">
            Episodes
          </Heading>
          <Body className="text-text-secondary mb-8 max-w-xl">
            Netflix-style library of unconventional paths, coming soon.
          </Body>
          <EmptyState
            title="No episodes here yet"
            description="Episodes will show up here once they’re released. In the meantime, start with the pilot."
            actionLabel="Watch the pilot"
            actionHref="/episodes/pilot"
            icon={<span>🎬</span>}
          />
        </Container>
      </div>
    );
  }

  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        <Heading level={1} className="mb-6">
          Episodes
        </Heading>
        <Body className="text-text-secondary mb-8 max-w-xl">
          Stories of builders finding the third door, designed for binge-watching.
        </Body>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {episodes.map((episode) => (
            <EpisodeCard key={episode.id} {...episode} />
          ))}
        </div>
      </Container>
    </div>
  );
}
