import Link from 'next/link';
import Container from '@/components/ui/container';
import Card from '@/components/ui/card';
import { Heading, Body, Caption } from '@/components/ui/typography';

interface ContentItem {
  title: string;
  description: string;
  type: 'episode' | 'essay';
  href: string;
  thumbnailUrl?: string;
}

interface ContentGridProps {
  items: ContentItem[];
}

export default function ContentGrid({ items }: ContentGridProps) {
  return (
    <section className="py-16 bg-offwhite">
      <Container>
        <Heading level={2} className="mb-8">
          Recent Stories
        </Heading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <Link key={index} href={item.href}>
              <Card className="h-full flex flex-col overflow-hidden">
                {/* Thumbnail */}
                <div className="relative w-full h-48 bg-charcoal flex items-center justify-center">
                  <div className="text-offwhite/50">
                    {item.type === 'episode' ? '▶' : '📄'}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                  <Caption className="text-text-secondary uppercase tracking-wide mb-2">
                    {item.type === 'episode' ? 'Episode' : 'Essay'}
                  </Caption>
                  
                  <Heading level={3} className="mb-2 line-clamp-2">
                    {item.title}
                  </Heading>
                  
                  <Body className="text-sm text-text-secondary line-clamp-2">
                    {item.description}
                  </Body>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
