import Card from '@/components/ui/card';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';

interface MapEntryCardProps {
  name: string;
  description: string;
  category: string;
  geography: string;
  eligibility: string;
  applicationUrl: string;
}

export default function MapEntryCard({
  name,
  description,
  category,
  geography,
  eligibility,
  applicationUrl,
}: MapEntryCardProps) {
  return (
    <Card className="h-full flex flex-col">
      <div className="flex items-start justify-between mb-3">
        <Heading level={3} className="flex-1">
          {name}
        </Heading>
        <Caption className="bg-gold text-charcoal px-2 py-1 rounded text-xs font-bold whitespace-nowrap ml-2">
          {category}
        </Caption>
      </div>

      <Body className="text-sm text-text-secondary mb-4 flex-1">
        {description}
      </Body>

      <div className="space-y-2 mb-4">
        <div className="flex items-start gap-2">
          <Caption className="text-text-secondary font-bold min-w-[80px]">
            Location:
          </Caption>
          <Caption className="text-text-secondary">{geography}</Caption>
        </div>
        
        <div className="flex items-start gap-2">
          <Caption className="text-text-secondary font-bold min-w-[80px]">
            Eligibility:
          </Caption>
          <Caption className="text-text-secondary">{eligibility}</Caption>
        </div>
      </div>

      <Button
        href={applicationUrl}
        variant="secondary"
        size="sm"
        className="w-full"
      >
        Learn More →
      </Button>
    </Card>
  );
}
