import { track, type BeforeSendEvent } from '@vercel/analytics/react';

// Vercel Web Analytics: cookieless page views, plus a few conversion events.
// Custom events (track) are recorded on Vercel's Pro and Enterprise plans only; on Hobby they are not stored.
// Event data must never hold personal details (names, emails, phone numbers, addresses).

// Signed-in areas are not tracked.
const PRIVATE_PATHS = /^\/(dashboard|admin|add-property)(\/|$)/;

export const dropPrivateRoutes = (event: BeforeSendEvent): BeforeSendEvent | null =>
  PRIVATE_PATHS.test(new URL(event.url).pathname) ? null : event;

// Which contact link was clicked, from its href.
const contactEvent = (href: string): string | null => {
  if (href.startsWith('https://wa.me/')) return 'WhatsApp click';
  if (href.startsWith('tel:')) return 'Call click';
  if (href.startsWith('mailto:')) return 'Email click';
  if (href.startsWith('https://ig.me/') || href.startsWith('https://www.instagram.com/')) return 'Instagram click';
  if (href.startsWith('https://www.linkedin.com/')) return 'LinkedIn click';
  if (href.startsWith('https://search.google.com/local/writereview')) return 'Google review click';
  return null;
};

// One listener for every contact link on the site (navbar, footer, mobile bar, chatbot, page copy).
// Returns a cleanup function.
export const trackContactClicks = () => {
  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element | null)?.closest?.('a[href]');
    const name = link && contactEvent(link.getAttribute('href') || '');
    if (name) track(name, { page: window.location.pathname });
  };
  document.addEventListener('click', onClick, { capture: true });
  return () => document.removeEventListener('click', onClick, { capture: true });
};

export const trackQuoteSubmitted = (cleaningType: string, beds: number) =>
  track('Quote submitted', { package: cleaningType, beds });
