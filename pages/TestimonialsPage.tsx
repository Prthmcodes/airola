import React, { useEffect, useState } from 'react';
import { Testimonial } from '../types';
import { db } from '../db';
import TestimonialCard from '../components/TestimonialCard';
import TestimonialForm from '../components/TestimonialForm';
import { GOOGLE_REVIEW_URL } from '../config/promos';
import TestimonialPreview, { isSamplePreview } from '../components/TestimonialPreview';

// The summary line only appears once there are enough reviews for an average to mean something.
const SUMMARY_MIN_REVIEWS = 3;

const TestimonialsPage: React.FC = () => {
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    db.getApprovedTestimonials()
      .then(rows => { if (!cancelled) { setReviews(rows); setStatus('ready'); } })
      .catch(err => { console.error(err); if (!cancelled) setStatus('error'); });
    return () => { cancelled = true; };
  }, []);

  // Computed from the approved rows on every load, never typed in.
  const count = reviews.length;
  const average = count ? (reviews.reduce((sum, r) => sum + r.rating, 0) / count).toFixed(1) : null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">What London hosts say</h1>
        <p className="text-lg text-slate-700">Honest reviews from hosts we've cleaned for.</p>
        {count >= SUMMARY_MIN_REVIEWS && (
          <p className="mt-4 text-lg font-bold text-slate-900">
            <span aria-hidden="true" className="text-amber-600">★</span> {average} from {count} host reviews
          </p>
        )}
      </header>

      {status === 'loading' && <p role="status" className="text-center text-slate-600 mb-12">Loading reviews…</p>}
      {/* Dev-only layout preview (?preview=1); stripped from production builds */}
      {import.meta.env.DEV && isSamplePreview() && (
        <section aria-label="Sample reviews (development preview)" className="mb-16">
          <TestimonialPreview />
        </section>
      )}

      {/* Space kept for reviews: until the first is approved (or if they can't load), invite one instead. */}
      {status !== 'loading' && count === 0 && !(import.meta.env.DEV && isSamplePreview()) && (
        <div className="bg-white rounded-[2rem] border border-dashed border-[rgb(172,216,206)] p-8 sm:p-10 text-center max-w-2xl mx-auto mb-12">
          <p className="text-lg text-slate-700">We're new, so there are no reviews here yet. If we've cleaned for you, we'd love an honest one below.</p>
        </div>
      )}
      {count > 0 && (
        <section aria-labelledby="reviews-heading" className="mb-16">
          <h2 id="reviews-heading" className="sr-only">Host reviews</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map(r => (
              <li key={r.id}><TestimonialCard testimonial={r} /></li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="leave-review-heading" className="max-w-2xl mx-auto">
        <h2 id="leave-review-heading" className="text-2xl md:text-3xl font-black text-slate-900 mb-6 text-center">Leave a review</h2>
        <TestimonialForm />
        <p className="mt-8 text-center text-slate-700">
          Have we cleaned for you? You can also{' '}
          <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-[#2D6E5F] underline underline-offset-2 hover:text-[#245A4E]">
            review us on Google<span className="sr-only"> (opens in a new tab)</span>
          </a>. Good or bad, an honest review helps other hosts.
        </p>
      </section>
    </div>
  );
};

export default TestimonialsPage;
