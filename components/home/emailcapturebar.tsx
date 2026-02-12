'use client';

import { useState, FormEvent } from 'react';
import Container from '@/components/ui/container';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';

export default function EmailCaptureBar() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // ✅ Add this back!
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    
    // Simulate API call
    console.log('Email submitted:', email);
    
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1000);
  };

  return (
    <section className="py-12 bg-gold">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <Heading level={2} className="text-charcoal mb-4">
            Get new stories first
          </Heading>
          
          <Body className="text-charcoal/80 mb-6">
            Weekly episodes, maps, and builder stories.
          </Body>

          {status === 'success' ? (
            <div className="py-4">
              <Caption className="text-charcoal font-medium">
                ✓ Thanks! Check your email to confirm.
              </Caption>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="px-4 py-3 rounded-lg text-base border-2 border-transparent focus:border-charcoal focus:outline-none flex-1 sm:max-w-sm"
                disabled={status === 'loading'}
                required
              />
              
              <Button 
                variant="secondary" 
                size="md"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          )}

          {status === 'error' && (
            <Caption className="text-charcoal/80 mt-2">
              Please enter a valid email address.
            </Caption>
          )}
        </div>
      </Container>
    </section>
  );
}
