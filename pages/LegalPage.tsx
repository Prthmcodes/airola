import React from 'react';
import { REBOOK_RULE, REBOOK_DETAIL, ONE_OFFER_RULE } from '../config/pricing';

// Change this by hand whenever the wording below changes. Never work it out from today's date.
const LAST_UPDATED = '22 December 2026';

const LegalPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-slate-700">
      <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Privacy, Terms &amp; Cookies</h1>
      <p className="text-slate-600 mb-12">Last updated: {LAST_UPDATED}</p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Privacy Policy</h2>
        <p className="mb-4 leading-relaxed">
          Airola ("we", "us") provides turnover cleaning services for short-let hosts in London, UK. When you request a
          quote, enter a giveaway, or create an account, we collect the personal information you provide: your name,
          email address, phone number, property address, and any notes you choose to share (such as access instructions).
          The data controller is Nandni Thakur trading as Airola, 44 Aylmer Road, Dagenham, RM8 3LP, United Kingdom
          (contact@airola.co.uk).
        </p>
        <p className="mb-4 leading-relaxed">
          We use this information solely to provide and schedule cleaning services, respond to your enquiries, and — if
          you opt in — send you offers. We do not sell your data. Your data is stored with our service providers (Supabase,
          Google, Vercel and Stripe), who may process it outside the UK under appropriate safeguards, and only authorised
          team members have access to it. Cleaning staff receive only the details
          needed to complete a job.
        </p>
        <h3 className="text-lg font-bold text-slate-900 mb-2">Our lawful basis</h3>
        <p className="mb-2 leading-relaxed">UK data protection law requires a lawful basis for each use of your information. Ours are:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4 leading-relaxed">
          <li><strong>Contract:</strong> to give you a quote you asked for, and to arrange, carry out and invoice your cleans.</li>
          <li><strong>Legitimate interests:</strong> to answer general enquiries, keep our service secure and deal with complaints or claims.</li>
          <li><strong>Consent:</strong> to send you offers, and to publish a review you submit. You can withdraw consent at any time by emailing us.</li>
          <li><strong>Legal obligation:</strong> to keep the records that tax law requires.</li>
        </ul>
        <p className="mb-4 leading-relaxed">
          Under UK GDPR you have the right to access, correct, or request deletion of your personal data at any time.
          To exercise these rights, email <a href="mailto:contact@airola.co.uk" className="text-[#2D6E5F] font-bold hover:underline">contact@airola.co.uk</a> and
          we will respond within 30 days.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Terms &amp; Conditions</h2>
        <p className="mb-4 leading-relaxed">
          Quotes shown on this site are estimates based on the information you provide; the final price is confirmed
          before any service takes place. There are no long-term contracts. Bookings can be cancelled or rescheduled
          by contacting us.
        </p>
        <p className="mb-4 leading-relaxed">
          Rebook discount: {REBOOK_RULE} {REBOOK_DETAIL}{' '}
          {ONE_OFFER_RULE}
        </p>
        <p className="mb-4 leading-relaxed">
          Giveaway prizes cannot be exchanged for cash, combined with other offers or transferred. The full giveaway
          terms are on the giveaway page. Giveaway promoter: Nandni Thakur trading as Airola, 44 Aylmer Road, Dagenham, RM8 3LP, United Kingdom,
          contact@airola.co.uk. The winner's name is available on request by emailing contact@airola.co.uk.
          The winner's name will only be published with their permission. We reserve the right to decline service
          for properties that cannot be verified.
        </p>
        <p className="mb-4 leading-relaxed">
          First-Clean Guarantee: if your first clean with us is not guest-ready, call, message or email us within
          24 hours of the clean and we will come back and re-clean the affected areas free.
        </p>
        <p className="mb-4 leading-relaxed">
          Airola is fully insured. Any damage claims must be reported within 48 hours of the completed clean.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Cookie Policy</h2>
        <p className="leading-relaxed">
          This site uses only essential storage needed to keep you logged in and operate the service. We do not use
          advertising or third-party tracking cookies.
        </p>
      </section>
    </div>
  );
};

export default LegalPage;
