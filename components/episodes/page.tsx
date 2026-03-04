// app/episodes/page.tsx
import Container from '@/components/ui/container';
import { Heading } from '@/components/ui/typography';
import EpisodeCard from '@/components/episodes/episodecard';
import EmptyState from '@/components/ui/empty-state';
import { mockEpisodes } from '@/lib/mock-data';

export default function EpisodesPage() {
  const episodes = mockEpisodes;

  if (!episodes || episodes.length === 0) {
    return (
      <div className="py-24 bg-background min-h-screen">
        <Container>
          <Heading level={1} className="mb-8">
            Episodes
          </Heading>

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
        <Heading level={1} className="mb-8">
          Episodes
        </Heading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {episodes.map((episode) => (
            <EpisodeCard key={episode.id} {...episode} />
          ))}
        </div>
      </Container>
    </div>
  );
}
