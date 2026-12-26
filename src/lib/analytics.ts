type LandingEventName = 'landing_page_view' | 'landing_cta_click' | 'landing_form_submit' | 'landing_section_scroll';

type LandingEventParams = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (command: 'event', eventName: string, params?: Record<string, unknown>) => void;
    posthog?: { capture?: (eventName: string, properties?: Record<string, unknown>) => void };
    plausible?: (eventName: string, options?: { props?: Record<string, unknown> }) => void;
  }
}

const buildPayload = (eventName: LandingEventName, params: LandingEventParams = {}) => ({
  event: eventName,
  page: window.location.pathname,
  timestamp: Date.now(),
  ...params,
});

export const trackLandingEvent = (eventName: LandingEventName, params: LandingEventParams = {}) => {
  if (typeof window === 'undefined') {
    return;
  }

  const payload = buildPayload(eventName, params);

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }

  if (window.posthog?.capture) {
    window.posthog.capture(eventName, payload);
  }

  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props: payload });
  }
};
