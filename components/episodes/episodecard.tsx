import Link from 'next/link';
import Card from '@/components/ui/card';
import { Heading, Body, Caption } from '@/components/ui/typography';

interface EpisodeCardProps {
  title: string;
  synopsis: string;
  duration: string;
  slug: string;
  series?: string;
  thumbnailUrl?: string;
}

export default function EpisodeCard({
  title,
  synopsis,
  duration,
  slug,
  series,
  thumbnailUrl,
}: EpisodeCardProps) {
  return (
    <Link href={`/episodes/${slug}`}>
      <Card className="overflow-hidden h-full flex flex-col">
        {/* Thumbnail with Play Icon */}
        <div className="relative w-full h-48 bg-charcoal flex items-center justify-center group">
          {thumbnailUrl ? (
            <div className="text-offwhite/50">Image placeholder</div>
          ) : (
            <div className="text-offwhite/50 text-5xl">▶</div>
          )}
          
          {/* Play Icon Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-all duration-200">
            <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform">
              <span className="text-charcoal text-2xl ml-1">▶</span>
            </div>
          </div>

          {/* Series Badge */}
          {series && (
            <div className="absolute top-3 left-3">
              <span className="bg-gold text-charcoal px-2 py-1 rounded text-xs font-bold">
                {series}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          <Heading level={3} className="mb-2 line-clamp-2">
            {title}
          </Heading>
          
          <Body className="text-sm text-text-secondary line-clamp-2 flex-1">
            {synopsis}
          </Body>

          <Caption className="text-text-secondary mt-3">
            {duration}
          </Caption>
        </div>
      </Card>
    </Link>
  );
}
