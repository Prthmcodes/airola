import React from 'react';
import JsonLd from './JsonLd';
import { SITE_URL, DEFAULT_OG_IMAGE, BUSINESS_ID } from '../config/routes';
import { SERVICE_AREAS } from '../config/areas';
import { TIER_NAMES, tierPrice } from '../config/pricing';
import { INSTAGRAM_URL, LINKEDIN_URL, GOOGLE_BUSINESS_URL } from '../config/promos';

// Sitewide LocalBusiness, rendered on every page (so it is in each prerendered snapshot).
// Areas, prices and profiles come from config, so they can't drift from the rest of the site.
// No Review or AggregateRating markup: the site has no third-party reviews to mark up.
export const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,
  name: 'Airola',
  description: 'Airbnb and short-let turnover cleaning in East and Central London with photo proof after every clean.',
  url: SITE_URL,
  telephone: '+447925123219',
  email: 'contact@airola.co.uk',
  image: DEFAULT_OG_IMAGE,
  logo: `${SITE_URL}/icon-512.png`,
  priceRange: '££',
  // Open 24 hours, confirmed by the owner and the same as the Google Business Profile
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'London',
    addressRegion: 'Greater London',
    addressCountry: 'GB',
  },
  areaServed: SERVICE_AREAS.map(name => ({ '@type': 'Place', name: name.endsWith('London') ? name : `${name}, London` })),
  makesOffer: [
    {
      '@type': 'Offer',
      name: TIER_NAMES.standard,
      price: String(tierPrice('standard')),
      priceCurrency: 'GBP',
      description: 'Guest-ready Airbnb turnover with linen change and bed making, damage and low-stock check and photo confirmation. Price for 1 bedroom.',
    },
    {
      '@type': 'Offer',
      name: TIER_NAMES.premium,
      price: String(tierPrice('premium')),
      priceCurrency: 'GBP',
      description: 'Everything in Standard plus dishwashing, fridge cleaned inside and out and microwave inside, essentials restocking, priority booking and pre-check-in double inspection. Price for 1 bedroom.',
    },
  ],
  hasMap: GOOGLE_BUSINESS_URL,
  sameAs: [INSTAGRAM_URL, LINKEDIN_URL, GOOGLE_BUSINESS_URL],
};

const LocalBusinessSchema: React.FC = () => <JsonLd data={LOCAL_BUSINESS_SCHEMA} />;

export default LocalBusinessSchema;
