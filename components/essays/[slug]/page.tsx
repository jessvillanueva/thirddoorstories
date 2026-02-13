import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Container from '@/components/ui/container';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';
import EssayCard from '@/components/essays/essaycard';
import { mockEssays } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return mockEssays.map((essay) => ({
    slug: essay.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const essay = mockEssays.find((e) => e.slug === params.slug);

  if (!essay) {
    return {
      title: 'Essay Not Found',
    };
  }

  return {
    title: `${essay.title} | Third Door Stories`,
    description: essay.description,
  };
}

export default function EssayPage({ params }: PageProps) {
  const essay = mockEssays.find((e) => e.slug === params.slug);

  if (!essay) {
    notFound();
  }

  // Get related essays (same tags, excluding current)
  const relatedEssays = mockEssays
    .filter((e) => e.id !== essay.id && e.tags.some((tag: string) => essay.tags.includes(tag)))
    .slice(0, 2);

  return (
    <div className="py-16 bg-background min-h-screen">
      <Container>
        {/* Cover Image */}
        <div className="relative w-full aspect-[1200/630] overflow-hidden rounded-lg mb-8">
          <Image
            src={essay.coverImageUrl}
            alt={essay.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>

        {/* Article Content */}
        <article className="max-w-3xl mx-auto">
          {/* Meta */}
          <div className="flex items-center gap-3 mb-6">
            <Caption className="text-text-secondary">
              {formatDate(essay.publishedAt)}
            </Caption>
            <span className="text-text-secondary">•</span>
            <Caption className="text-text-secondary">{essay.readTime}</Caption>
          </div>

          {/* Title */}
          <Heading level={1} className="mb-6">
            {essay.title}
          </Heading>

          {/* Tags */}
          {essay.tags && essay.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {essay.tags.map((tag: string) => (
                <Caption
                  key={tag}
                  className="bg-offwhite text-text-secondary px-3 py-1 rounded-full border border-border"
                >
                  {tag}
                </Caption>
              ))}
            </div>
          )}

          {/* Body Content */}
          <div className="prose prose-lg max-w-none mb-12">
            {/* Render markdown-style body */}
            {essay.body.split('\n\n').map((paragraph: string, index: number) => {
              // Handle headings
              if (paragraph.startsWith('## ')) {
                return (
                  <Heading key={index} level={2} className="mt-8 mb-4">
                    {paragraph.replace('## ', '')}
                  </Heading>
                );
              }
              
              // Handle bold text
              const formattedText = paragraph
                .split('**')
                .map((part: string, i: number) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));

              return (
                <Body key={index} className="mb-6 leading-relaxed">
                  {formattedText}
                </Body>
              );
            })}
          </div>

          {/* Email CTA */}
          <div className="bg-offwhite border-2 border-border p-8 rounded-lg mb-12">
            <Heading level={3} className="mb-4">
              Get Essays Like This in Your Inbox
            </Heading>
            <Body className="text-text-secondary mb-6">
              Weekly stories, maps, and insights on microgrants, residencies, and building outside the default path.
            </Body>
            <Button href="/#email-signup" variant="primary" size="lg">
              Join the List
            </Button>
          </div>
        </article>

        {/* Related Essays */}
        {relatedEssays.length > 0 && (
          <div className="max-w-6xl mx-auto mt-16">
            <Heading level={2} className="mb-8">
              Related Reads
            </Heading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedEssays.map((relatedEssay) => (
                <EssayCard key={relatedEssay.id} essay={relatedEssay} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
