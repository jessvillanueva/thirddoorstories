// app/episodes/[slug]/loading.tsx
import Container from '@/components/ui/container';
import { Heading, Body } from '@/components/ui/typography';

export default function EpisodeDetailLoading() {
  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        <Heading level={1} className="mb-6">
          Loading episode…
        </Heading>
        <Body className="text-text-secondary">
          Getting this story ready to play.
        </Body>
      </Container>
    </div>
  );
}