import React from 'react';
import { Check } from 'lucide-react';
import { Page } from '../types';
import RouteLink from '../components/RouteLink';
import { SERVICE_AREAS_TEXT } from '../config/areas';
import { EXTRA_BEDROOM, REBOOK_RULE, tierPrice } from '../config/pricing';

interface PropertyManagersPageProps {
  onNavigate: (page: Page) => void;
}

const LINK = 'inline font-bold text-[#2D6E5F] underline underline-offset-2 hover:text-[#245A4E]';

// Only claims already made elsewhere on the site. Do not add account managers, volume rates, invoicing terms or
// response times until the owner has confirmed them.
const EVERY_TURNOVER = [
  'Photos sent on WhatsApp after the clean, so you can check a unit without visiting it',
  'A damage and low-stock check, reported to you straight away',
  'Beds made with the clean linen you leave at the property',
  'The same package list for every unit',
  'No contract',
];

const STEPS = [
  { title: 'Tell us about the units', text: 'Send the postcode, number of bedrooms and bathrooms, and how we get in, for each property.' },
  { title: 'Get a price for each one', text: `Prices follow our public price list: from £${tierPrice('standard')} for a 1-bedroom Standard Turnover, plus £${EXTRA_BEDROOM} per extra bedroom. We confirm each price before we clean.` },
  { title: 'Send your check-out dates', text: 'Share the check-out and check-in time for every booking. Same-day turnovers depend on availability, so early notice helps.' },
  { title: 'Check the photos', text: 'We message you when each unit is finished. You can forward the photos to the owner or keep them with your booking records.' },
];

const PropertyManagersPage: React.FC<PropertyManagersPageProps> = ({ onNavigate }) => (
  <div className="max-w-4xl mx-auto px-4 py-16">
    <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Airbnb Turnover Cleaning for Property Managers</h1>
    <p className="text-lg text-slate-700 leading-relaxed mb-12">
      If you look after short-lets for other people, a missed clean is your problem twice: once with the guest and once
      with the owner. Airola cleans between stays for co-hosts, property managers and letting agents in East and Central
      London, and sends you photos of every unit.
    </p>

    <section className="mb-12">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">What you get with every turnover</h2>
      <ul className="space-y-3 text-slate-700">
        {EVERY_TURNOVER.map(line => (
          <li key={line} className="flex items-start">
            <Check className="w-5 h-5 mr-2 mt-0.5 text-[#2D6E5F] shrink-0" aria-hidden="true" /> {line}
          </li>
        ))}
      </ul>
    </section>

    <section className="mb-12">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">How to book several units</h2>
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STEPS.map((s, i) => (
          <li key={s.title} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">{i + 1}. {s.title}</h3>
            <p className="text-slate-700 leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <section className="mb-12">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">Prices and repeat cleans</h2>
      <p className="text-slate-700 leading-relaxed mb-3">
        {REBOOK_RULE} For a busy unit, that can apply to most of its turnovers. See the{' '}
        <RouteLink page={Page.PRICING} onNavigate={onNavigate} className={LINK}>full price list</RouteLink> for what each
        package includes.
      </p>
    </section>

    <section className="mb-12">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">Where we work</h2>
      <p className="text-slate-700 leading-relaxed">
        We cover East and Central London, including {SERVICE_AREAS_TEXT}. If your units are spread out, send us the
        postcodes and we tell you which ones we can reach.
      </p>
    </section>

    <div className="flex flex-col sm:flex-row gap-4">
      <a href="https://wa.me/447925123219" target="_blank" rel="noopener noreferrer" className="px-8 py-4 text-center bg-[#2D6E5F] text-white rounded-2xl font-bold text-lg hover:bg-[#245A4E] transition-colors">
        Send us your units on WhatsApp
      </a>
      <RouteLink page={Page.CONTACT} onNavigate={onNavigate} className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:border-[#2D6E5F] transition-colors">
        Call or email us
      </RouteLink>
    </div>
  </div>
);

export default PropertyManagersPage;
