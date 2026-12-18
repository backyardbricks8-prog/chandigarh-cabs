'use client';

import { MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/lib/taxi-data';

const NAV_LINKS = [
  { href: '#tariff', label: 'Highway Tariff' },
  { href: '#fleet', label: 'Fleet Lineup' },
  { href: '#reviews', label: 'Reviews (5.0)' },
  { href: '#office', label: 'Sector 34 Office' },
];

export default function Header() {
  const defaultWhatsappHref = buildWhatsAppUrl(
    'Hello Chandigarh Taxi Service, I would like to inquire about an outstation or airport cab.'
  );

  return (
    <>
      {/* 1. Utility Top Dispatch Strip */}
      <div className="bg-[#141517] text-stone-300 text-xs border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs">
            <span
              aria-hidden="true"
              className="inline-block w-2 h-2 bg-[#E59500] rounded-xs shrink-0"
            />
            <span>SECTOR 34C, CHANDIGARH • 24/7 OUTSTATION DISPATCH</span>
          </div>
          <a
            href={BUSINESS_INFO.telHref}
            className="font-mono font-medium text-white hover:text-[#E59500] transition-colors tabular-nums whitespace-nowrap"
          >
            DISPATCH DESK: {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Editorial Sticky Main Header */}
      <header className="sticky top-0 z-40 w-full bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#E2E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[54px] md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Bold Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-display text-sm sm:text-base font-bold tracking-tight text-[#141517] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] rounded-sm"
          >
            <span
              aria-hidden="true"
              className="w-3.5 h-3.5 bg-[#E59500] inline-block shrink-0"
            />
            <span>CHANDIGARH TAXI SERVICE</span>
          </a>

          {/* Zone 2: Minimal Text Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-700"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#141517] underline-offset-4 hover:underline decoration-[#E59500] decoration-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Crisp Bordered WhatsApp Dispatch Button */}
          <div className="flex items-center shrink-0">
            <a
              href={defaultWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-md border border-[#141517] bg-white hover:bg-[#141517] text-[#141517] hover:text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-2 group"
            >
              <MessageSquare className="w-4 h-4 text-[#15803D] group-hover:text-[#E59500] shrink-0 transition-colors" />
              <span>WhatsApp Dispatch</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
