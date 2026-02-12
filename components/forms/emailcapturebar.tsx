'use client';

import { useState, FormEvent } from 'react';
import { Body, Caption } from '@/components/ui/typography';
import { trackEvent } from '@/lib/analytics';

export default function EmailCaptureBar() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Client-side validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setMessage(data.message || 'Thanks! Check your email to confirm.');
        setEmail('');
        
        // Track successful signup
        trackEvent('Email Signup', { location: 'homepage' });
      } else {
        setStatus('error');
        setMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      setStatus('error');
      setMessage('Network error. Please try again later.');
    }
  };

  return (
    <div className="bg-offwhite border-2 border-border p-8 rounded-lg">
      <Body className="mb-4 font-medium">
        Get early access to new stories and the Third Door Map
      </Body>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            disabled={status === 'loading' || status === 'success'}
            className="flex-1 px-4 py-3 rounded-lg border-2 border-border focus:border-gold focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Email address"
          />
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="px-4 py-3 bg-gold text-charcoal font-medium rounded-lg hover:bg-gold/90 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap transition-all"
          >
            {status === 'loading' ? 'Joining...' : status === 'success' ? 'Subscribed!' : 'Join the List'}
          </button>
        </div>

        {/* Status Messages */}
        {message && (
          <div
            className={`p-3 rounded-lg ${
              status === 'success'
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
            role="alert"
          >
            <Caption className={status === 'success' ? 'text-green-800' : 'text-red-800'}>
              {message}
            </Caption>
          </div>
        )}

        {status !== 'success' && (
          <Caption className="text-text-secondary">
            No spam. Unsubscribe anytime.
          </Caption>
        )}
      </form>
    </div>
  );
}
