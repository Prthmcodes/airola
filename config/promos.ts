// Promotions switchboard. The giveaway opens and closes itself from these dates (UK time, with the
// Europe/London offset written out: +01:00 in British Summer Time, +00:00 after the clocks go back).
// Keep the close guard in step when the dates change: currently
// supabase/migrations/20261214000000_giveaway_december.sql (earlier giveaway migrations hold older dates).
export const GIVEAWAY_STARTS_AT = new Date('2026-12-14T00:00:00+00:00');
export const GIVEAWAY_ENDS_AT = new Date('2027-01-12T23:59:00+00:00');
// Stored with every entry so each giveaway's entries stay separate. Entries from the first giveaway
// (10 Oct to 7 Nov 2026) have no campaign value.
export const GIVEAWAY_CAMPAIGN = 'giveaway-2026-12';

export const GIVEAWAY_PROMOTER = 'Nandni Thakur trading as Airola, 44 Aylmer Road, Dagenham, RM8 3LP, United Kingdom, contact@airola.co.uk';
export const GIVEAWAY_DRAW_METHOD = 'a random draw from all valid entries, made with a computer random-number generator';
export const GIVEAWAY_PRIZE_VALID_DAYS = 60;
// Eligible areas, fixed when this giveaway opened. Not SERVICE_AREAS: the entry terms must not change while it runs.
export const GIVEAWAY_AREAS = ['Stratford', 'Royal Wharf', 'Canary Wharf', 'Canning Town', 'Hackney Wick', 'Bow', 'Mile End', 'Leyton'] as const;
export const GIVEAWAY_AREAS_TEXT = `${GIVEAWAY_AREAS.slice(0, -1).join(', ')} and ${GIVEAWAY_AREAS[GIVEAWAY_AREAS.length - 1]}`;

export const isGiveawayOpen = (now = new Date()) =>
  now >= GIVEAWAY_STARTS_AT && now <= GIVEAWAY_ENDS_AT;

// e.g. "Saturday 7 November 2026, 11:59pm"
// Built from parts because browsers punctuate the full en-GB format differently.
export const formatUkDate = (date: Date) => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true,
  }).formatToParts(date);
  const p = (type: string) => parts.find((x: Intl.DateTimeFormatPart) => x.type === type)?.value ?? '';
  return `${p('weekday')} ${p('day')} ${p('month')} ${p('year')}, ${p('hour')}:${p('minute')}${p('dayPeriod').toLowerCase()}`;
};

export const INSTAGRAM_HANDLE = 'airola.uk';
export const INSTAGRAM_URL = 'https://www.instagram.com/airola.uk/';
export const INSTAGRAM_DM_URL = 'https://ig.me/m/airola.uk';
// Google Business Profile, as a stable CID link (the maps.app.goo.gl share link resolves to this place).
export const GOOGLE_BUSINESS_URL = 'https://www.google.com/maps?cid=422741872069117617';
// Opens Google's own review form for the same profile.
export const GOOGLE_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJ1TRK6oGl2EcRsQZdLH7h3QU';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/airola/';
