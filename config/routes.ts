import { Page } from '../types';
import { AREA_PAGES } from './areas';
import { BLOG_INDEX_META, BLOG_POSTS } from '../content/blog';
import { EXTRA_BEDROOM, tierPrice } from './pricing';
import { isGiveawayOpen } from './promos';

const blogPostMeta = (page: Page) => {
  const post = BLOG_POSTS.find(p => p.page === page);
  if (!post) throw new Error(`No blog post in content/blog.ts for ${page}`);
  return post.meta;
};

// Canonical host: the apex domain (non-www) serves the site directly. Canonicals, og:url and the sitemap all use it.
export const SITE_URL = 'https://airola.co.uk';
// Node id of the sitewide LocalBusiness JSON-LD, referenced by other blocks (e.g. the Service on /pricing).
export const BUSINESS_ID = `${SITE_URL}/#business`;
// Branded 1200x630 card (logo and brand colours), used for every page that has no image of its own.
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;
export const DEFAULT_OG_IMAGE_ALT = 'Airola logo with the words Airbnb turnover cleaning, East London';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  // Social-share text when it should differ from the meta description
  ogDescription?: string;
  noindex?: boolean;
}

// SEO: every page gets a real URL, title and description (titles <= 60 chars, descriptions <= 155)
export const PAGE_META: Record<Page, PageMeta> = {
  [Page.LANDING]: { path: '/', title: 'Airbnb Turnover Cleaning East London | Airola', description: 'Airbnb turnover cleaning in East and Central London. Photo proof sent to your WhatsApp after every clean. Get your price in 60 seconds.', ogDescription: 'Flawless Airbnb turnovers, every check-out. Guest-ready cleaning, linen changes and restocking for hosts in East and Central London. Photo proof every clean.' },
  [Page.PRICING]: { path: '/pricing', title: `Airbnb Cleaning Prices, From £${tierPrice('standard')} | Airola`, description: `Airbnb turnover cleaning prices in London: Standard from £${tierPrice('standard')}, Premium from £${tierPrice('premium')} (1-bed), +£${EXTRA_BEDROOM} per extra bedroom. No contract, photo proof every clean.` },
  [Page.QUOTE]: { path: '/quote', title: 'Get Your Turnover Clean Price in 60 Seconds | Airola', description: 'Instant price for your Airbnb turnover clean in East or Central London. Choose bedrooms, package and add-ons to see your total. No payment now.' },
  [Page.REVIEW]: { path: '/quote/review', title: 'Review Your Quote | Airola', description: 'Confirm your Airbnb turnover cleaning quote.', noindex: true },
  [Page.GIVEAWAY]: { path: '/giveaway', title: 'Win a Free Turnover Clean | Airola Giveaway', description: `East London Airbnb hosts: enter free to win a free 1-bed Standard Turnover, worth £${tierPrice('standard')}. One winner, random draw. Closes 12 January 2027.`, noindex: !isGiveawayOpen() },
  [Page.ABOUT_US]: { path: '/about-us', title: 'About Airola | Airbnb Turnover Cleaners in East London', description: 'About Airola: a small London team that only does Airbnb and short-let turnover cleaning, across East and Central London, with photos after every clean.' },
  [Page.TESTIMONIALS]: { path: '/testimonials', title: 'Airbnb Host Reviews | Airola', description: "Reviews from London Airbnb hosts on Airola's turnover cleaning, with photo proof after every clean. Cleaned with us? Leave your own review." },
  [Page.CONTACT]: { path: '/contact', title: 'Contact Airola | Airbnb Cleaning East London', description: 'Contact Airola about Airbnb turnover cleaning by WhatsApp, phone or email. Serving East and Central London, from Ilford and Stratford to Shoreditch.' },
  [Page.LEGAL]: { path: '/legal', title: 'Terms, Privacy and Giveaway Rules | Airola', description: 'Airola terms and conditions, privacy policy, cookie policy and giveaway rules for our Airbnb and short-let turnover cleaning in London.' },
  [Page.LOGIN]: { path: '/login', title: 'Host Login | Airola', description: 'Log in to manage your Airbnb turnover cleans.', noindex: true },
  [Page.DASHBOARD]: { path: '/dashboard', title: 'Host Hub | Airola', description: 'Manage your properties and turnover cleans.', noindex: true },
  [Page.ADMIN_DASHBOARD]: { path: '/admin', title: 'Command Center | Airola', description: 'Airola operations dashboard.', noindex: true },
  [Page.STAFF_MANAGEMENT]: { path: '/admin/team', title: 'Team | Airola', description: 'Airola team management.', noindex: true },
  [Page.ADD_PROPERTY]: { path: '/add-property', title: 'Register a Property | Airola', description: 'Add a listing to your Airola portfolio.', noindex: true },
  [Page.BONUS]: { path: '/giveaway/entered', title: "You're In | Airola Giveaway", description: 'Giveaway entry confirmed.', noindex: true },
  [Page.THANKS]: { path: '/thanks', title: 'Thank You | Airola', description: 'Thanks from Airola.', noindex: true },
  [Page.NOT_FOUND]: { path: '/404', title: 'Page Not Found | Airola', description: 'This page could not be found.', noindex: true },
  [Page.AREA_STRATFORD]: AREA_PAGES['stratford'].meta,
  [Page.AREA_CANARY_WHARF]: AREA_PAGES['canary-wharf'].meta,
  [Page.AREA_ROYAL_WHARF]: AREA_PAGES['royal-wharf'].meta,
  [Page.AREA_SHOREDITCH]: AREA_PAGES['shoreditch'].meta,
  [Page.AREA_BETHNAL_GREEN]: AREA_PAGES['bethnal-green'].meta,
  [Page.AREA_MILE_END]: AREA_PAGES['mile-end'].meta,
  [Page.AREA_BOW]: AREA_PAGES['bow'].meta,
  [Page.AREA_CANNING_TOWN]: AREA_PAGES['canning-town'].meta,
  [Page.AREA_MANOR_PARK]: AREA_PAGES['manor-park'].meta,
  [Page.AREA_ILFORD]: AREA_PAGES['ilford'].meta,
  [Page.AREA_GOODMAYES]: AREA_PAGES['goodmayes'].meta,
  [Page.AREA_CENTRAL_LONDON]: AREA_PAGES['central-london'].meta,
  [Page.PROPERTY_MANAGERS]: { path: '/for-property-managers', title: 'Airbnb Cleaning for Property Managers | Airola', description: 'Turnover cleaning for co-hosts, property managers and letting agents in East and Central London. Photo proof for every unit, clear prices and no contract.' },
  [Page.BLOG]: BLOG_INDEX_META,
  [Page.BLOG_COST]: blogPostMeta(Page.BLOG_COST),
  [Page.BLOG_CHECKLIST]: blogPostMeta(Page.BLOG_CHECKLIST),
  [Page.BLOG_DURATION]: blogPostMeta(Page.BLOG_DURATION),
  [Page.BLOG_SAME_DAY]: blogPostMeta(Page.BLOG_SAME_DAY),
  [Page.BLOG_PHOTO_PROOF]: blogPostMeta(Page.BLOG_PHOTO_PROOF),
  [Page.BLOG_CLEANING_FEE]: blogPostMeta(Page.BLOG_CLEANING_FEE),
  [Page.BLOG_TURNOVER_MEANING]: blogPostMeta(Page.BLOG_TURNOVER_MEANING),
};

export const pathFor = (page: Page) => PAGE_META[page].path;

export const canonicalUrl = (path: string) => `${SITE_URL}${path}`;
