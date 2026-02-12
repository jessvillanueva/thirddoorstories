import Link from 'next/link';
import Card from '@/components/ui/card';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';

interface FeaturedCardProps {
  title: string;
  description: string;
  type: 'episode' | 'essay';
  href: string;
  thumbnailUrl?: string;
}

export default function FeaturedCard({
  title,
  description,
  type,
  href,
  thumbnailUrl,
}: FeaturedCardProps) {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href={href}>
          <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300">
            {/* Badge */}
            <div className="absolute top-4 left-4 z-10">
              <span className="bg-gold text-charcoal px-3 py-1 rounded-full text-sm font-bold">
                Latest
              </span>
            </div>

            {/* Thumbnail */}
            <div className="relative w-full h-[400px] md:h-[500px] bg-charcoal flex items-center justify-center">
              {thumbnailUrl ? (
                <div className="text-offwhite/50">Image placeholder</div>
              ) : (
                <div className="text-offwhite/50 text-lg">
                  {type === 'episode' ? '▶ Video' : '📄 Essay'}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-8">
              <Caption className="text-text-secondary uppercase tracking-wide mb-2">
                {type === 'episode' ? 'Episode' : 'Essay'}
              </Caption>
              
              <Heading level={2} className="mb-4">
                {title}
              </Heading>
              
              <Body className="text-text-secondary mb-6 line-clamp-3">
                {description}
              </Body>
              
              <Button variant="primary" size="md">
                {type === 'episode' ? 'Watch Now' : 'Read More'}
              </Button>
            </div>
          </Card>
        </Link>
      </div>
    </section>
  );
}
