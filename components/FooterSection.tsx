'use client';

import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/lib/taxi-data';

export default function FooterSection() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Chandigarh Taxi Service, I would like to inquire about a cab booking.'
  );

  return (
    <footer
      id="office"
      className="bg-[#141517] text-slate-300 pt-14 sm:pt-16 pb-24 md:pb-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          {/* Left: Brand & Direct Dispatch */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-white uppercase">
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-[2px] bg-[#E59500] shrink-0"
              />
              <span>{BUSINESS_INFO.brandName}</span>
            </div>

            <p className="font-mono text-xs uppercase tracking-wider text-[#E59500]">
              {BUSINESS_INFO.subBrand}
            </p>

            <p className="text-sm text-slate-300 leading-relaxed max-w-md tracking-[0.01em]">
              Direct owner-operated outstation cab dispatch from Sector 34C,
              Chandigarh serving Delhi NCR, Himachal Pradesh, Punjab, and
              Chandigarh Airport (IXC).
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.telHref}
                className="min-h-[44px] px-4 py-2.5 rounded-md border border-neutral-700 bg-neutral-900 hover:border-[#E59500] text-white font-mono text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59500]"
              >
                <Phone className="w-4 h-4 text-[#E59500] shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Dispatch</span>
              </a>
            </div>
          </div>

          {/* Middle: Sector 34C Office Address & Operating Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-base font-bold text-white tracking-tight">
              Sector 34 Dispatch Office
            </h2>

            <div className="space-y-3.5 text-sm text-slate-300 tracking-[0.01em]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E59500] shrink-0 mt-1" />
                <div>
                  <p className="leading-relaxed">{BUSINESS_INFO.address}</p>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#E59500] hover:underline mt-1.5"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#E59500] shrink-0 mt-1" />
                <div>
                  <p className="font-mono text-xs text-slate-300 tabular-nums leading-relaxed">
                    {BUSINESS_INFO.operatingHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Timetable Shortcuts */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-base font-bold text-white tracking-tight">
              Sections
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href="#quote-widget"
                  className="hover:text-white hover:underline underline-offset-4 decoration-[#E59500] transition-colors"
                >
                  Quick Fare Inquiry
                </a>
              </li>
              <li>
                <a
                  href="#tariff"
                  className="hover:text-white hover:underline underline-offset-4 decoration-[#E59500] transition-colors"
                >
                  Highway Tariff Timetable
                </a>
              </li>
              <li>
                <a
                  href="#fleet"
                  className="hover:text-white hover:underline underline-offset-4 decoration-[#E59500] transition-colors"
                >
                  Fleet Lineup
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="hover:text-white hover:underline underline-offset-4 decoration-[#E59500] transition-colors"
                >
                  Customer Notes
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-xs text-neutral-400">
          <p>&copy; 2026 {BUSINESS_INFO.brandName}</p>
          <p className="text-neutral-300">
            Concept preview built by Falcon Media
          </p>
        </div>
      </div>
    </footer>
  );
}
