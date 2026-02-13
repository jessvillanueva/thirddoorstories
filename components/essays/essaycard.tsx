import Link from 'next/link';
import { Body, Caption } from '@/components/ui/typography';
import type { Essay } from '@/types/content';

interface EssayCardProps {
  essay: Essay;
}

export default function EssayCard({ essay }: EssayCardProps) {
  const formattedDate = new Date(essay.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link
      href={`/essays/${essay.id}`}
      className="block group border-2 border-foreground p-6 hover:bg-gold hover:border-gold transition-all duration-200"
    >
      <div className="mb-3">
        <Caption className="text-text-secondary group-hover:text-background">
          {formattedDate}
        </Caption>
      </div>
      
      <h3 className="text-2xl font-bold mb-3 group-hover:text-background transition-colors">
        {essay.title}
      </h3>
      
      <Body className="text-text-secondary group-hover:text-background">
        {essay.description}
      </Body>
      
      <div className="mt-4 text-gold group-hover:text-background font-medium">
        Read more →
      </div>
    </Link>
  );
}
