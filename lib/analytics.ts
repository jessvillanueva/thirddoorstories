// Plausible Analytics Event Tracking

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props: Record<string, any> }) => void;
  }
}

type EventName =
  | 'Email Signup'
  | 'Patreon Click'
  | 'Episode Play'
  | 'Map Filter'
  | 'Episode Click'
  | 'Story Submit';

type EventProps = Record<string, string | number | undefined>;

export function trackEvent(eventName: EventName, props?: EventProps) {
  // Only track in production and if Plausible is loaded
  if (typeof window !== 'undefined' && window.plausible) {
    try {
      window.plausible(eventName, { props: props || {} });
      console.log(`📊 Analytics: ${eventName}`, props);
    } catch (error) {
      console.error('Analytics tracking error:', error);
    }
  } else if (process.env.NODE_ENV === 'development') {
    // Log events in development for debugging
    console.log(`📊 [Dev] Analytics: ${eventName}`, props);
  }
}
