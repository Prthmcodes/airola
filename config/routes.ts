import { Page } from '../types';
import { AREA_PAGES, areaNeedsConfirmation } from './areas';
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
  [Page.LANDING]: { path: '/', title: 'Airbnb Turnover Cleaning East London | Airola', description: 'Airbnb turnover cleaning in East London. Guest-ready resets with photo proof sent to your WhatsApp after every clean. Get your price in 60 seconds.', ogDescription: 'Flawless Airbnb turnovers, every check-out. Guest-ready cleaning, linen changes and restocking for short-let hosts in East London. Photo proof every clean.' },
  [Page.PRICING]: { path: '/pricing', title: `Airbnb Cleaning Prices, From £${tierPrice('standard')} | Airola`, description: `Airbnb turnover cleaning prices in East London: Standard from £${tierPrice('standard')}, Premium from £${tierPrice('premium')} (1-bed), +£${EXTRA_BEDROOM} per extra bedroom. No contract, photo proof every clean.` },
  [Page.QUOTE]: { path: '/quote', title: 'Get Your Turnover Clean Price in 60 Seconds | Airola', description: 'Instant price for your Airbnb turnover clean in East London. Choose bedrooms, package and add-ons and see your total in about 60 seconds. No payment now.' },
  [Page.REVIEW]: { path: '/quote/review', title: 'Review Your Quote | Airola', description: 'Confirm your Airbnb turnover cleaning quote.', noindex: true },
  [Page.GIVEAWAY]: { path: '/giveaway', title: 'Win a Free Turnover Clean | Airola Giveaway', description: `East London Airbnb hosts: enter free to win a free 1-bed Standard Turnover, worth £${tierPrice('standard')}. One winner, random draw. Closes 12 January 2027.`, noindex: !isGiveawayOpen() },
  [Page.ABOUT_US]: { path: '/about-us', title: 'About Airola | Airbnb Turnover Cleaners in East London', description: 'About Airola: an East London team that only does Airbnb and short-let turnover cleaning, with photo proof sent to your WhatsApp after every clean we do.' },
  [Page.TESTIMONIALS]: { path: '/testimonials', title: 'Airbnb Host Reviews | Airola', description: "Reviews from East London Airbnb hosts on Airola's turnover cleaning, with photo proof after every clean. Cleaned with us? Leave your own review." },
  [Page.CONTACT]: { path: '/contact', title: 'Contact Airola | Airbnb Cleaning East London', description: 'Contact Airola about Airbnb turnover cleaning in East London by WhatsApp, phone or email. Serving Stratford, Royal Wharf, Canary Wharf and nearby areas.' },
  [Page.LEGAL]: { path: '/legal', title: 'Terms, Privacy and Giveaway Rules | Airola', description: 'Airola terms and conditions, privacy policy, cookie policy and giveaway rules for our Airbnb and short-let turnover cleaning service in East London.' },
  [Page.LOGIN]: { path: '/login', title: 'Host Login | Airola', description: 'Log in to manage your Airbnb turnover cleans.', noindex: true },
  [Page.DASHBOARD]: { path: '/dashboard', title: 'Host Hub | Airola', description: 'Manage your properties and turnover cleans.', noindex: true },
  [Page.ADMIN_DASHBOARD]: { path: '/admin', title: 'Command Center | Airola', description: 'Airola operations dashboard.', noindex: true },
  [Page.STAFF_MANAGEMENT]: { path: '/admin/team', title: 'Team | Airola', description: 'Airola team management.', noindex: true },
  [Page.ADD_PROPERTY]: { path: '/add-property', title: 'Register a Property | Airola', description: 'Add a listing to your Airola portfolio.', noindex: true },
  [Page.BONUS]: { path: '/giveaway/entered', title: "You're In | Airola Giveaway", description: 'Giveaway entry confirmed.', noindex: true },
  [Page.THANKS]: { path: '/thanks', title: 'Thank You | Airola', description: 'Thanks from Airola.', noindex: true },
  [Page.NOT_FOUND]: { path: '/404', title: 'Page Not Found | Airola', description: 'This page could not be found.', noindex: true },
  // Area pages stay noindex until every [CONFIRM] in config/areas.ts is filled in.
  [Page.AREA_STRATFORD]: { ...AREA_PAGES.stratford.meta, noindex: areaNeedsConfirmation(AREA_PAGES.stratford) },
  [Page.AREA_CANARY_WHARF]: { ...AREA_PAGES['canary-wharf'].meta, noindex: areaNeedsConfirmation(AREA_PAGES['canary-wharf']) },
  [Page.AREA_ROYAL_WHARF]: { ...AREA_PAGES['royal-wharf'].meta, noindex: areaNeedsConfirmation(AREA_PAGES['royal-wharf']) },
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
