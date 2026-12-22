import { EXTRA_BEDROOM, tierPrice } from './pricing';
import { Page } from '../types';

// Every area Airola serves, in display order. Used by the home page, chatbot, blog, contact page and LocalBusiness JSON-LD.
// public/llms.txt lists the same areas: keep it in step.
export const SERVICE_AREAS = [
  'Stratford', 'Canary Wharf', 'Royal Wharf', 'Shoreditch', 'Bethnal Green', 'Bow', 'Mile End', 'Hackney Wick',
  'Canning Town', 'Leyton', 'Manor Park', 'Ilford', 'Goodmayes', 'Central London',
] as const;
const listText = (names: readonly string[]) => `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
// For "East and Central London, including ...", so Central London itself is left out.
export const SERVICE_AREAS_TEXT = listText(SERVICE_AREAS.filter(name => name !== 'Central London'));

// Location pages (/areas/...). Rules for the copy:
// - Each page has its own text: no paragraph or answer is reused with the place name swapped.
// - Local facts are public ones (boroughs, stations, building types). Never say or imply that Airola has cleaned
//   somewhere, or describe a job, unless the owner has confirmed it.
// - A new page also needs: a Page entry (types.ts), config/routes.ts, ROUTES in scripts/prerender.mjs,
//   public/sitemap.xml and public/llms.txt.
export interface AreaPage {
  slug: string;
  page: Page;
  name: string;
  // Wider area named in the copy. Central London pages must not say "East London".
  region: 'East London' | 'Central London';
  meta: { path: string; title: string; description: string };
  intro: string;
  // What short-lets there tend to be like, and what that means for the clean
  properties: string[];
  // Getting there and getting in
  access: string[];
  faq: { q: string; a: string }[];
  // Set only where the owner has confirmed that Airola has worked there (confirmed 22 December 2026)
  workedHere?: string;
  // Neighbourhoods inside a wider area, each with its own public local facts
  places?: { name: string; text: string }[];
  // Set only where a published review on /testimonials names this area
  hasReview?: boolean;
  // Slugs of nearby area pages to link to
  nearby: string[];
}

const area = ({ description, ...a }: Omit<AreaPage, 'meta' | 'region'> & { description: string; region?: AreaPage['region'] }): AreaPage => ({
  region: 'East London',
  ...a,
  meta: {
    path: `/areas/${a.slug}`,
    title: `Airbnb Turnover Cleaning in ${a.name} | Airola`,
    description: `Airbnb turnover cleaning in ${a.name} from £${tierPrice('standard')} (1-bed). ${description}`,
  },
});

export const AREA_PAGES = {
  stratford: area({
    slug: 'stratford',
    page: Page.AREA_STRATFORD,
    name: 'Stratford',
    description: 'East Village flats to Victorian terraces, with photo proof after every clean.',
    intro: 'Stratford hosts welcome guests for the Olympic Park, the stadium, Westfield and quick trains across London. Airola resets your flat or house between those stays and sends you photos when it is ready.',
    properties: [
      'Short-lets here fall into two groups. Around Queen Elizabeth Olympic Park and East Village (E20) they are mostly newer flats in managed blocks, often with an open-plan kitchen and living room and a balcony. Towards Maryland and West Ham (E15) there are more Victorian terraces and converted flats, with stairs, separate kitchens and older bathrooms.',
      'The two need different attention. In a newer flat, glass, dark worktops and shower screens show every mark. In a terrace, hallways and stairs pick up the most dirt from suitcases. Tell us which you have and we plan the clean around it.',
    ],
    access: [
      'Stratford station has the Central, Jubilee and Elizabeth lines, the DLR and the Overground. Parking is harder: Newham Council applies event-day parking rules in several Stratford zones, from 8am to 9pm, even on days when the zone would not normally operate.',
      'If your turnover falls on a match or concert day, tell us when you book. Guests may also leave or arrive later than usual because of the crowds, so an agreed key handover matters more than on a quiet day.',
    ],
    faq: [
      { q: 'Can you clean on a stadium event day?', a: 'Yes, if we have a slot. Book as early as you can and tell us about any parking or access limits at your building, because local parking rules change on event days.' },
      { q: 'My East Village block has a concierge. What do you need?', a: 'Tell the concierge to expect us and send us the building name, the entrance to use and how we collect the key. If the block needs contractors registered in advance, do that before the first clean.' },
      { q: 'How much is a 2-bedroom flat in Stratford?', a: `A Standard Turnover for a 2-bedroom property is £${tierPrice('standard', 2)}, and a Premium Turnover is £${tierPrice('premium', 2)}. We confirm your exact price before we clean.` },
    ],
    nearby: ['bow', 'manor-park', 'canning-town'],
  }),
  'canary-wharf': area({
    slug: 'canary-wharf',
    page: Page.AREA_CANARY_WHARF,
    name: 'Canary Wharf',
    description: 'For high-rise flats across E14, with photos sent to your WhatsApp every time.',
    intro: 'Canary Wharf guests often come for work and expect a flat that feels like a hotel room. Airola handles the turnover between stays, from the bed linen to the coffee cups, so you do not have to cross the Isle of Dogs with a mop.',
    properties: [
      'Most homes around the estate, Wood Wharf and South Quay are flats in tall, modern blocks. Floor-to-ceiling windows, handleless kitchens and mirrored bathrooms look excellent when they are spotless and poor when they are not, so fingerprints and water marks are the details to watch.',
      'Many flats are studios or one-bedroom homes where guests sleep, cook and work in the same space. The desk, the sofa and the kitchen worktop all get used, and all need resetting. If you leave a set layout for work guests, send us a photo so we know how it should look.',
    ],
    access: [
      'The Jubilee line, the Elizabeth line and the DLR all stop at Canary Wharf, which makes the area easy to reach without a car. The slow part is usually inside the building: reception desks, lift fobs, long corridors and rules about when contractors may enter.',
      'Give us the reception hours, the floor and flat number, and where the bin room is. If your building only lets contractors in at certain times, tell us before you set your check-out time, because it shortens the window for the clean.',
    ],
    faq: [
      { q: 'Do you clean high-rise flats with a front desk?', a: 'Yes. Leave our name with the front desk and tell us what identification they ask for. We also need a fob or key that works for the lift, the flat and the bin room.' },
      { q: 'Do you clean the outside of the windows?', a: 'No. A turnover covers the inside of the flat. Outside glass on a tall building is normally looked after by the building manager.' },
      { q: 'Can you restock coffee and toiletries for business guests?', a: `Yes, from supplies you leave at the flat. Restocking is part of Premium Turnover, or a £10 add-on with Standard Turnover. We tell you when something is running low.` },
    ],
    nearby: ['royal-wharf', 'canning-town', 'bow'],
  }),
  'royal-wharf': area({
    slug: 'royal-wharf',
    page: Page.AREA_ROYAL_WHARF,
    name: 'Royal Wharf',
    description: 'Riverside flats and townhouses in E16, checked and photographed before check-in.',
    intro: 'Royal Wharf is a riverside neighbourhood in E16, close to London City Airport and the ExCeL exhibition centre. Airola does the changeover for hosts whose guests arrive with a flight or an event to catch.',
    properties: [
      'The development was finished in 2020 and has around 3,400 homes, a mix of apartments and townhouses. Because the homes are fairly new, guests expect them to look new. Pale floors, white kitchens and balcony doors facing the Thames show dust quickly.',
      'A townhouse is a bigger job than the bedroom count suggests, since there are several floors to carry linen and equipment up. Include the number of floors and bathrooms in your notes so we allow enough time.',
    ],
    access: [
      'West Silvertown and Pontoon Dock are the nearest DLR stations, and river boats stop at Royal Wharf Pier. Street names and block names here can be confusing for a first visit, so a map pin and the block entrance are more useful to us than the postcode alone.',
      'Event dates at ExCeL can fill several flats at once, with everyone checking out on the same morning. If you already know your busy dates, send them together and we can plan the cleans in one go.',
    ],
    faq: [
      { q: 'Can you fit a clean around an early flight from City Airport?', a: 'An early check-out helps, because it gives us longer before the next guest. Tell us the time your guest expects to leave and we agree a start time with you.' },
      { q: 'Do you clean the balcony?', a: 'It is not on our standard turnover list. If your balcony needs sweeping or the furniture needs wiping between guests, ask us when you book and we confirm whether we can include it.' },
      { q: 'Can you clean several flats in Royal Wharf on the same day?', a: 'Ask us, and give as much notice as you can. Send the check-out and check-in time for each flat so we can tell you honestly whether they all fit.' },
    ],
    nearby: ['canning-town', 'canary-wharf', 'stratford'],
  }),
  shoreditch: area({
    slug: 'shoreditch',
    page: Page.AREA_SHOREDITCH,
    name: 'Shoreditch',
    description: 'Warehouse lofts and city flats reset between guests, with photo proof.',
    intro: 'Guests choose Shoreditch for its restaurants, bars, street art and nearness to the City. That means late nights, weekend stays and quick changeovers. Airola gets the property back to its listing photos before the next group arrives.',
    properties: [
      'Shoreditch is known for converted warehouses, and it also has new-build blocks and flats above shops and restaurants. Lofts bring exposed brick, metal window frames, high ledges and wooden floors, which collect dust in places an ordinary flat does not have.',
      'Weekend groups use a kitchen and living room hard. Glasses, spills on the sofa and full bins are what you should expect on a Sunday, so we check for stains and damage as we go and message you while there is still time to act.',
    ],
    access: [
      'Shoreditch High Street is on the Overground, and Old Street and Liverpool Street stations are both close. Most of the area is in Hackney, but some streets to the east are in Tower Hamlets, so parking and rubbish rules can change from one road to the next.',
      'Flats above a business often have an unmarked side door. Please send a photo of the entrance and tell us which bell or key safe is yours. Tell us, too, where rubbish goes, because bags left on a busy street at the wrong time can lead to a fine.',
    ],
    faq: [
      { q: 'Can you clean on Sundays after a weekend stay?', a: 'Ask us for the date you need. Sunday is a common changeover day in Shoreditch, so early notice gives you the best chance of the slot you want.' },
      { q: 'What happens if guests have had a party?', a: 'If we find damage, you hear about it straight away, with photos. If you already know the property needs more than a normal turnover, tell us before the clean so we can confirm the price and the time it needs.' },
      { q: 'Do you clean loft and warehouse apartments?', a: 'Yes. Tell us about anything unusual, such as a mezzanine bed, a ladder, bare brick or an untreated wood floor, so we can plan the clean and allow enough time.' },
    ],
    workedHere: 'We have already worked in Shoreditch, and we take new hosts here.',
    hasReview: true,
    nearby: ['bethnal-green', 'central-london', 'bow'],
  }),
  'bethnal-green': area({
    slug: 'bethnal-green',
    page: Page.AREA_BETHNAL_GREEN,
    name: 'Bethnal Green',
    description: 'Period flats, estate flats and conversions in E2, guest-ready before check-in.',
    intro: 'Bethnal Green puts guests a short walk from Columbia Road, Victoria Park and Brick Lane, often in a real neighbourhood flat instead of a hotel. Airola keeps that flat ready for each new arrival.',
    properties: [
      'Homes in E2 are varied. There are Victorian terraces split into flats, a large number of post-war council-built blocks, many now privately owned, and former workshops turned into apartments. Two flats on one street can need very different cleans.',
      'Older flats tend to have smaller bathrooms with less ventilation, so grout, sealant and extractor covers are the places to watch, because damp shows there first. We check for damage at every turnover, and you hear about it from us instead of from a guest review.',
    ],
    access: [
      'Bethnal Green has a Central line station and a separate Overground station with the same name, a few minutes apart. When you give a guest or a cleaner directions, say which one you mean.',
      'Estate blocks can have several numbered entrances, and not all of them have a lift. Send us the block name, the staircase and the floor. On Sundays the flower market takes over Columbia Road, so nearby streets are slow to get through in the morning.',
    ],
    faq: [
      { q: 'My flat is on the third floor with no lift. Is that a problem?', a: 'Please tell us when you book. It helps us plan what we carry up and how long to allow, especially if there is linen and rubbish to bring down.' },
      { q: 'Can you wash the linen at the flat?', a: 'Yes, if there is a washing machine and enough time between guests. We do not take laundry away or hire out linen, so most hosts keep at least one clean spare set in the flat.' },
      { q: 'Do you cover the streets between Bethnal Green and Shoreditch?', a: 'We cover both areas. Send us your postcode on WhatsApp and we confirm.' },
    ],
    workedHere: 'Bethnal Green is one of the areas where Airola has already worked.',
    nearby: ['shoreditch', 'mile-end', 'central-london'],
  }),
  bow: area({
    slug: 'bow',
    page: Page.AREA_BOW,
    name: 'Bow',
    description: 'Terraces, canalside flats and factory conversions in E3, with photo proof.',
    intro: 'Bow gives guests a calmer base in the East End, between Victoria Park and the canals. Airola takes care of the hours between one booking and the next, including cleans at short notice when we have space.',
    properties: [
      'The area runs from Victorian terraces near Roman Road and Victoria Park to newer flats beside the waterways. It also has large conversions, such as the former Bryant and May match factory on Fairfield Road, now flats known as Bow Quarter.',
      'Period houses near the park are often let whole, to families. That means more beds, travel cots, high chairs and garden doors with muddy footprints. Tell us which beds and extras each booking needs, so that everything is set out for the right number of people.',
    ],
    access: [
      'Bow Road station is on the District and Hammersmith & City lines, and Bow Church on the DLR is a short walk away. Residential streets are mostly permit parking, so please tell us if you have a visitor permit we can use.',
      'In gated developments, we need the gate code as well as the block code and the key. Codes get changed without much notice, so check yours before a same-day turnover. Five lost minutes at a gate matter when a guest is on the way.',
    ],
    faq: [
      { q: 'My regular cleaner has cancelled. Can you step in?', a: 'Message us on WhatsApp with your postcode, bedroom count and check-in time. Same-day cleans depend on availability, and we tell you straight away if we cannot do it.' },
      { q: 'Can you set up a cot or an extra bed?', a: 'Ask us when you book. The cot or bed and its bedding need to be at the property, and a photo of how you like it set up is useful.' },
      { q: `Is a 3-bedroom house in Bow much more than a flat?`, a: `Each extra bedroom adds £${EXTRA_BEDROOM}. A Standard Turnover for a 3-bedroom house is £${tierPrice('standard', 3)}, compared with £${tierPrice('standard')} for a 1-bedroom flat.` },
    ],
    hasReview: true,
    nearby: ['mile-end', 'bethnal-green', 'stratford'],
  }),
  'mile-end': area({
    slug: 'mile-end',
    page: Page.AREA_MILE_END,
    name: 'Mile End',
    description: 'Period terraces, estate flats and canalside homes in E1 and E3.',
    intro: 'Mile End gives guests a direct Tube ride to both the West End and Stratford, with a long park and a canal on the doorstep. Airola turns the property round between bookings and sends photos when it is done.',
    workedHere: 'Airola has already worked in Mile End, so this is not a new part of the map for us.',
    properties: [
      'Around Tredegar Square there are early Victorian terraces with tall windows and several floors. A few streets away you find post-war estates, and by the Regent\'s Canal there are newer apartment blocks. Sash windows, high ceilings and painted shutters gather dust that a quick wipe at eye level will miss.',
      'Queen Mary University of London is on Mile End Road, so some visitors come for open days, conferences and graduations. Families then arrive together, and a sofa bed is often in use. If yours will be made up, tell us and leave the extra set of linen out.',
    ],
    access: [
      'Mile End station has the Central, District and Hammersmith & City lines, and you can change between them across the same platform. The address may be E1 or E3 depending on the street, so check the full postcode before you send it to us.',
      'Mile End Road is a busy main road where stopping is restricted. A side street is easier for unloading, and most of those have Tower Hamlets permit bays. If your entrance is on the canal towpath or behind a courtyard, a short video from the street to the door is the clearest guide.',
    ],
    faq: [
      { q: 'Can you make up a sofa bed as well as the main bed?', a: 'Yes, if you tell us before the clean and there is clean linen for it at the property. We change the linen and make the beds in both packages.' },
      { q: 'How soon should I report a problem with my first clean?', a: 'Within 24 hours of the clean. Call or message us, and if the property was not guest-ready we come back and re-clean the affected areas free.' },
      { q: 'What would a 2-bedroom flat in Mile End cost with dishwashing added?', a: `A Standard Turnover for 2 bedrooms is £${tierPrice('standard', 2)}, and dishwashing is a £10 add-on, so £${tierPrice('standard', 2) + 10}. Premium includes it, at £${tierPrice('premium', 2)}.` },
    ],
    nearby: ['bow', 'bethnal-green', 'stratford'],
  }),
  'canning-town': area({
    slug: 'canning-town',
    page: Page.AREA_CANNING_TOWN,
    name: 'Canning Town',
    description: 'New towers and family houses in E16, turned over between every stay.',
    intro: 'Canning Town is popular with guests who want the ExCeL, the O2 and Canary Wharf within a few stops. Airola turns your property around between those short trips, and shows you the result in photos.',
    properties: [
      'New residential towers have gone up around the station, while the streets behind them still have houses and low-rise estate flats. A newly built flat may still be shedding building dust from its first months, so skirting boards, vents and the tops of doors deserve a regular check.',
      'Event visitors often stay one or two nights. Frequent changeovers wear out towels, bed linen and kitchen basics faster than long stays do. Every turnover includes a damage and low-stock check, so you know what to replace before a guest has to ask.',
    ],
    access: [
      'Canning Town station joins the Jubilee line, the DLR and a bus station, so it is one of the simplest places in East London for a cleaner to reach on time. Building work in the area can close footpaths and move entrances, so tell us if the usual way in has changed.',
      'New blocks may have parcel lockers, app-based entry or a management office in place of a key safe. If entry depends on an app, arrange a guest code or a spare fob for us before the first visit.',
    ],
    faq: [
      { q: 'How do you handle back-to-back one-night stays?', a: 'Send us the bookings as soon as they come in. Each stay is its own turnover, and any clean booked within 7 days of the last one at the same property gets 10% off.' },
      { q: 'Is there a minimum number of cleans?', a: 'No. There is no contract, so you can book one clean for a single event or arrange them as your calendar fills up.' },
      { q: 'What if something is missed?', a: 'Message us with a photo within 24 hours. If your first clean with us is not guest-ready, our First-Clean Guarantee means we come back and clean the affected areas again free.' },
    ],
    hasReview: true,
    nearby: ['royal-wharf', 'canary-wharf', 'stratford'],
  }),
  'manor-park': area({
    slug: 'manor-park',
    page: Page.AREA_MANOR_PARK,
    name: 'Manor Park',
    description: 'Whole houses and converted flats in E12, cleaned, checked and photographed.',
    intro: 'Manor Park sits between Forest Gate and Ilford, with direct trains into the centre and more space for the money than areas further in. Airola helps hosts here turn over whole houses and converted flats without giving up their own weekend.',
    properties: [
      'The streets are mainly Victorian terraces, laid out after the railway came. Many keep their original layout: a narrow hall, two reception rooms, a kitchen at the back and bedrooms upstairs. Others have been divided into flats or extended into the loft.',
      'A house like this has more floor, more stairs and more doors than a modern flat with the same number of bedrooms. If yours has period features that need gentle care, such as a tiled fireplace or original floorboards, tell us before the first clean.',
    ],
    access: [
      'Manor Park station is on the Elizabeth line, and Woodgrange Park on the Overground is also close. Wanstead Flats is just to the north, so in wet weather guests bring mud home. A good doormat and a shoe rack will save your carpets.',
      'Terraced houses rarely have a side entrance, which means bins may live in the front garden. Tell us your collection day and which bin is which, and we put the rubbish in the right one.',
    ],
    faq: [
      { q: 'Do you clean whole houses as well as flats?', a: `Yes. The price depends on the number of bedrooms and the package. A 4-bedroom house is £${tierPrice('standard', 4)} for a Standard Turnover, before any add-ons.` },
      { q: 'I live in the house and let one room. Can you help?', a: 'We clean short-let spaces between guests. Tell us which room, bathroom and shared areas the guest uses, and we confirm what we can do and the price.' },
      { q: 'Can you deal with the garden?', a: 'Gardening is not part of a turnover clean. We clean the inside of the property, empty the bins and check for damage and low stock.' },
    ],
    nearby: ['ilford', 'stratford', 'goodmayes'],
  }),
  ilford: area({
    slug: 'ilford',
    page: Page.AREA_ILFORD,
    name: 'Ilford',
    description: 'Town-centre flats and family homes in IG1, ready for your next check-in.',
    intro: 'Ilford works well for guests who want more room and a direct train into Central London. Airola looks after the turnover, whether you let a flat by the town centre or a family house a few streets away.',
    properties: [
      'New apartment buildings have been added around Ilford Hill and the High Road, close to the station. Beyond the centre, most homes are terraced and semi-detached houses with several bedrooms, a driveway or a garden.',
      'Larger homes attract families and groups visiting relatives, who stay longer and cook more. Hobs, extractor hoods, fridges and dining tables need more care than after a weekend for two. If you know the guests cooked every day, the fridge and microwave add-on is worth considering.',
    ],
    access: [
      'Ilford station is on the Elizabeth line in zone 4, within the London Borough of Redbridge. For town-centre flats, tell us which side of the station you are on and whether the block has its own parking.',
      'For houses, a key safe by the door is the simplest arrangement. Check that it opens easily in cold weather, change the code between bookings and send us the new one on the day. Please also tell us about alarms.',
    ],
    faq: [
      { q: 'Does the 90-night limit apply in Ilford?', a: 'Yes. Ilford is in Greater London, where a whole home can normally be short-let for up to 90 nights in a calendar year without planning permission. Check with Redbridge Council if you plan to let for longer.' },
      { q: 'Do you offer ordinary home cleaning in Ilford?', a: 'No. We only clean Airbnb and other short-let properties between guests. We do not offer regular domestic cleaning or end of tenancy cleaning.' },
      { q: 'How long does a family house take?', a: 'It depends on the bedrooms, bathrooms and the state it is left in. Give us your check-out and check-in times when you ask for a price, and we tell you if the gap is long enough.' },
    ],
    nearby: ['goodmayes', 'manor-park', 'stratford'],
  }),
  goodmayes: area({
    slug: 'goodmayes',
    page: Page.AREA_GOODMAYES,
    name: 'Goodmayes',
    description: 'Edwardian houses and flats in IG3, reset for each guest with photos to prove it.',
    intro: 'Goodmayes is a residential part of Redbridge, between Seven Kings and Chadwell Heath. If you host here but do not live round the corner, Airola can be the person who visits after each guest and tells you what they found.',
    properties: [
      'Edwardian terraces are the typical home, with bay windows, tiled halls and good-sized bedrooms. Many have been extended at the back into a large kitchen, and that is where guests spend most of their time and where most of the cleaning is.',
      'Original floor tiles and painted woodwork need gentle products. If you have a surface that should not get wet or a stone worktop that stains, leave a note in the kitchen cupboard as well as telling us, so it is there for every visit.',
    ],
    access: [
      'Goodmayes station is on the Elizabeth line. The streets are quiet and residential, and neighbours notice short-let guests, so bins out on the right day and a tidy front garden help to keep the peace.',
      'Many hosts here manage from a distance. For your first clean, a two-minute video of the house, showing the stopcock, the fuse box, the linen cupboard and the bin store, answers most of the questions we would otherwise ring you about.',
    ],
    faq: [
      { q: 'What does a 3-bedroom house in Goodmayes cost?', a: `£${tierPrice('standard', 3)} for a Standard Turnover or £${tierPrice('premium', 3)} for Premium. Both include changing the beds with your clean linen.` },
      { q: 'I live abroad. How do I know the clean was done?', a: 'You get photos on WhatsApp after every clean, along with a note of any damage or low stock. You can reply there if you want to see anything in more detail.' },
      { q: 'Can you let a tradesperson in while you are there?', a: 'It is not part of a turnover, so ask us before the clean. Repairs also make dust, so it is better to have the work finished before we start.' },
    ],
    nearby: ['ilford', 'manor-park', 'stratford'],
  }),
  'central-london': area({
    slug: 'central-london',
    page: Page.AREA_CENTRAL_LONDON,
    name: 'Central London',
    region: 'Central London',
    description: 'Soho, Covent Garden, Bloomsbury and nearby, with photo proof.',
    intro: 'Airola covers short-lets in the centre as well as in the east, including the City, Clerkenwell, Bloomsbury, Covent Garden, Soho and Fitzrovia. Guests here pay more per night and notice more, so each turnover ends with a check and a set of photos.',
    properties: [
      'Central flats are often compact and awkward: a mansion-block apartment with a long corridor, a studio on the top floor of a Georgian house, or rooms above a shop or theatre. There is rarely a spare cupboard, so storage for clean linen and supplies needs planning.',
      'In a small flat there is nowhere for clutter to hide. A chair in the wrong place or a crooked throw changes how the room looks against your listing. Send us your listing photos so we know how each room should look.',
    ],
    access: [
      'Much of the area is inside the Congestion Charge zone and parking is limited, so tell us about any loading or parking rules at your address. Each borough sets its own rubbish rules, and some streets only allow bags out at set times.',
      'Porters, shared front doors and listed buildings can all slow down entry. We need to know who holds the key, whether contractors have to sign in, and whether there are quiet hours for a vacuum cleaner. With check-out at 11am and check-in at 3pm, you have four hours in total, and access time comes out of that.',
    ],
    faq: [
      { q: 'Which parts of Central London do you cover?', a: 'We cover the City, Clerkenwell, Bloomsbury, Covent Garden, Soho and Fitzrovia. For anywhere else in the centre, ask us first. Send us your postcode on WhatsApp and we confirm before you book.' },
      { q: 'Do prices go up in the centre?', a: `Our prices start from the same £${tierPrice('standard')} for a 1-bedroom Standard Turnover. We confirm your exact price before we clean, once we know the address and access.` },
      { q: 'There is no room to store linen in my flat. What can I do?', a: 'We need clean linen at the property, as we do not hire it out. A vacuum bag under the bed or a lockable box in a hall cupboard is usually enough for one spare set.' },
    ],
    workedHere: 'We have already worked in Clerkenwell, Bloomsbury, Covent Garden, Soho and Fitzrovia.',
    places: [
      { name: 'City of London', text: 'The Square Mile has far more offices than homes, so short-lets are mostly flats in managed blocks and small developments. Streets are busy on weekdays and quiet at weekends. Liverpool Street, Moorgate and Bank stations are all inside it, and the City of London Corporation is the local authority.' },
      { name: 'Clerkenwell', text: 'Former workshops and warehouses here have become loft-style flats, next to Georgian terraces and newer blocks. Farringdon station has the Elizabeth line, Thameslink and three Underground lines. Most of the area is in Islington, with the western edge in Camden.' },
      { name: 'Bloomsbury', text: 'Garden squares, Georgian townhouses and large mansion blocks surround the British Museum and the university buildings. Expect shared entrances, long corridors and, in some blocks, a porter. Russell Square is on the Piccadilly line.' },
      { name: 'Covent Garden', text: 'Flats sit above shops, restaurants and theatres, and several streets near the Piazza are for pedestrians only at busy times. A clean is easier to reach on foot than by car, so tell us which door to use and where rubbish goes.' },
      { name: 'Soho', text: 'Homes are often small, on upper floors and close to bars that stay open late. Guests tend to be out in the evening and leave in a hurry in the morning. Tottenham Court Road station has the Elizabeth, Central and Northern lines.' },
      { name: 'Fitzrovia', text: 'This quieter area between Oxford Street and Euston Road mixes period conversions, mansion flats and new developments. It is split between Westminster and Camden, so check which council sets the rubbish and parking rules for your street.' },
    ],
    nearby: ['shoreditch', 'bethnal-green', 'canary-wharf'],
  }),
} satisfies Record<string, AreaPage>;

export const ALL_AREA_PAGES: AreaPage[] = Object.values(AREA_PAGES);
export const areaPageBySlug = (slug: string) => ALL_AREA_PAGES.find(a => a.slug === slug);
export const areaPageFor = (name: string): Page | undefined => ALL_AREA_PAGES.find(a => a.name === name)?.page;
