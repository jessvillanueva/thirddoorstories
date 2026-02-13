import Container from '@/components/ui/container';
import { Heading, Body } from '@/components/ui/typography';
import Button from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Container>
        <div className="text-center max-w-2xl mx-auto py-16">
          <Heading level={1} className="mb-4">
            404: Page Not Found
          </Heading>
          <Body className="text-text-secondary mb-8">
            The page you're looking for doesn't exist. It might have been moved or deleted.
          </Body>
          <div className="flex gap-4 justify-center">
            <Button href="/" variant="primary" size="lg">
              Go Home
            </Button>
            <Button href="/map" variant="secondary" size="lg">
              Explore the Map
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
