// app/episodes/loading.tsx
import Container from '@/components/ui/container';
import { Heading, Body } from '@/components/ui/typography';
import LoadingSpinner from '@/components/ui/loading-spinner';

export default function EpisodesLoading() {
  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        <Heading level={1} className="mb-6">
          Episodes
        </Heading>
        <div className="flex items-center gap-3 text-text-secondary">
          <LoadingSpinner />
          <Body>Loading episodes…</Body>
        </div>
      </Container>
    </div>
  );
}
