// Plausible Analytics Event Tracking

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props: Record<string, string | number | undefined> }
    ) => void;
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
  if (typeof window !== 'undefined' && typeof window.plausible === 'function') {
    try {
      window.plausible(eventName, { props: props || {} });

      if (process.env.NODE_ENV === 'development') {
        // Helpful log in dev; ignored in production
        // eslint-disable-next-line no-console
        console.log(`📊 Analytics: ${eventName}`, props);
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Analytics tracking error:', error);
    }
  } else if (process.env.NODE_ENV === 'development') {
    // Log events in development for debugging when Plausible is not loaded
    // eslint-disable-next-line no-console
    console.log(`📊 [Dev] Analytics: ${eventName}`, props);
  }
}
