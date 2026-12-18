'use client';

import { buildWhatsAppUrl } from '@/lib/taxi-data';

const POPULAR_CORRIDOR_LINKS: string[] = [
  'One Way Cab Chandigarh to Delhi',
  'Chandigarh to IGI Airport T3 Taxi',
  'Chandigarh to Shimla One Way Taxi',
  'Chandigarh to Manali Outstation Cab',
  'Chandigarh to Amritsar One Way Cab',
  'Chandigarh Airport (IXC) Pickup & Drop',
  'Chandigarh to Kasol & Kullu Taxi',
  'Chandigarh to Dharamshala Cab',
];

export default function SeoCorridorsSection() {
  return (
    <section className="border-t border-[#E2E0D8] bg-[#F7F6F2] py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-stone-600 mb-3">
            Popular One-Way Cab Corridors From Chandigarh
          </h3>
          <div className="flex flex-wrap gap-2 text-xs">
            {POPULAR_CORRIDOR_LINKS.map((routeLabel) => {
              const href = buildWhatsAppUrl(
                `Hello Chandigarh Taxi Service, I would like to check fare & availability for: ${routeLabel}.`
              );
              return (
                <a
                  key={routeLabel}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[36px] bg-white border border-[#E2E0D8] hover:border-[#141517] px-3 py-1.5 rounded-xs text-stone-700 hover:text-[#141517] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517]"
                >
                  {routeLabel}
                </a>
              );
            })}
          </div>
        </div>

        <div className="pt-5 border-t border-[#E2E0D8]">
          <h3 className="font-mono text-xs uppercase tracking-wider text-stone-600 mb-2">
            24/7 Doorstep Pickup Areas
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Sector 34 Chandigarh • Sector 17 • Sector 22 • Sector 43 ISBT • IT
            Park Chandigarh • Mohali (Phase 1 to 11, Airport Road, Kharar) •
            Panchkula (Sector 1 to 21, Zirakpur, Pinjore).
          </p>
        </div>
      </div>
    </section>
  );
}
