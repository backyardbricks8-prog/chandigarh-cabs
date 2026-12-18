'use client';

import { Star } from 'lucide-react';
import { TESTIMONIALS, BUSINESS_INFO } from '@/lib/taxi-data';

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-14 sm:py-20 bg-white border-b border-[#E2E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (4/12): 5.0 Google Score Summary Block */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[#E59500] font-semibold">
              PASSENGER NOTES
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141517]">
              Real Customer Notes
            </h2>

            <div className="p-5 bg-[#F7F6F2] border border-[#E2E0D8] rounded-lg space-y-2.5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-4xl sm:text-5xl font-bold text-[#141517] tabular-nums tracking-tight">
                  5.0
                </span>
                <div
                  className="flex items-center gap-0.5"
                  aria-label="5 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 text-[#E59500] fill-[#E59500]"
                    />
                  ))}
                </div>
              </div>
              <p className="font-mono text-xs font-semibold text-[#141517] tabular-nums">
                {BUSINESS_INFO.googleRating}
              </p>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Verified feedback from outstation, airport, and Himachal hill
                bookings dispatched from Sector 34C, Chandigarh.
              </p>
            </div>
          </div>

          {/* Right Column (8/12): 3 Border-Separated Customer Reviews */}
          <div className="lg:col-span-8 border-t border-b border-[#E2E0D8] divide-y divide-[#E2E0D8]">
            {TESTIMONIALS.map((review) => (
              <article key={review.id} className="py-6 first:pt-5 last:pb-5">
                <p className="text-base sm:text-lg leading-relaxed text-[#141517]">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 mt-3">
                  {review.meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
