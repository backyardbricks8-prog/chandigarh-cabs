'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/taxi-data';

interface MobileStickyBarProps {
  whatsappHref: string;
}

export default function MobileStickyBar({
  whatsappHref,
}: MobileStickyBarProps) {
  return (
    <div
      role="region"
      aria-label="Mobile quick dispatch actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E0D8] grid grid-cols-2 divide-x divide-[#E2E0D8]"
    >
      <a
        href={BUSINESS_INFO.telHref}
        className="min-h-[50px] px-2 py-2.5 bg-[#141517] hover:bg-neutral-900 text-white font-mono text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59500]"
      >
        <Phone className="w-3.5 h-3.5 text-[#E59500] shrink-0" />
        <span>Call {BUSINESS_INFO.phoneDisplay}</span>
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[50px] px-2 py-2.5 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>WhatsApp Quote</span>
      </a>
    </div>
  );
}
