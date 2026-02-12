import Container from '@/components/ui/container';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-[600px] md:min-h-screen bg-charcoal flex items-center">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
      
      {/* Content */}
      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6 py-20">
          {/* Main heading */}
          <Heading level={1} className="text-offwhite">
            Third Door Stories
          </Heading>
          
          {/* Subheading */}
          <Body className="text-offwhite/90 max-w-2xl mx-auto">
            These paths exist. They're just invisible unless you stumble onto them.
          </Body>
          
          {/* Caption */}
          <Caption className="text-offwhite/70">
            For 17-30 deciding what's worth building
          </Caption>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button href="/episodes" variant="primary" size="lg">
              Watch Latest Episode
            </Button>
            
            <Link 
              href="/map" 
              className="text-offwhite hover:text-gold transition-colors duration-200 text-lg font-medium"
            >
              Explore the Map →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}