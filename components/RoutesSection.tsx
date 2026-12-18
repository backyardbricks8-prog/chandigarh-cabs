'use client';

import { useState } from 'react';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import {
  TARIFF_ROWS,
  type TariffRow,
  buildWhatsAppUrl,
} from '@/lib/taxi-data';

type CorridorFilter = 'all' | 'hills' | 'ncr' | 'punjab';

const FILTER_OPTIONS: { id: CorridorFilter; label: string }[] = [
  { id: 'all', label: 'All Corridors' },
  { id: 'ncr', label: 'Delhi & IXC' },
  { id: 'hills', label: 'Himachal Hills' },
  { id: 'punjab', label: 'Punjab' },
];

interface RoutesSectionProps {
  onCustomizeRow: (row: TariffRow) => void;
}

export default function RoutesSection({ onCustomizeRow }: RoutesSectionProps) {
  const [filter, setFilter] = useState<CorridorFilter>('all');

  const visibleRows = TARIFF_ROWS.filter((row) =>
    filter === 'all' ? true : row.category === filter
  );

  const buildRowWhatsappHref = (row: TariffRow) =>
    buildWhatsAppUrl(
      [
        `Hello Chandigarh Taxi Service, I want to book this route:`,
        ``,
        `Route: ${row.route}`,
        `Corridor: ${row.distanceTime}`,
        `Tariff Board Rates: Sedan ${row.sedanFare} | SUV ${row.suvFare}`,
        ``,
        `Please confirm cab availability.`,
      ].join('\n')
    );

  return (
    <section
      id="tariff"
      className="py-14 sm:py-20 bg-white border-b border-[#E2E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Corridor Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#E59500] font-semibold">
              DISPATCH RATE BOARD
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141517] mt-1 text-balance">
              Highway Tariff Timetable
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2 leading-relaxed">
              Fixed one-way base rates from Chandigarh Tricity. No return-trip
              surcharges on listed single-side drops.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter highway corridors"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F7F6F2] border border-[#E2E0D8] rounded-md self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.id)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] ${
                    active
                      ? 'bg-[#141517] text-white'
                      : 'text-neutral-600 hover:text-[#141517]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tariff Sheet Container */}
        <div className="bg-white border border-[#E2E0D8] rounded-lg overflow-hidden">
          {/* Desktop Timetable */}
          <table className="hidden md:table w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F6F2] border-b border-[#E2E0D8] font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                <th className="py-3.5 px-5 font-semibold">Route Corridor</th>
                <th className="py-3.5 px-5 font-semibold">
                  Distance &amp; Highway
                </th>
                <th className="py-3.5 px-5 font-semibold text-right">
                  Sedan (Dzire)
                </th>
                <th className="py-3.5 px-5 font-semibold text-right">
                  SUV (Ertiga)
                </th>
                <th className="py-3.5 px-5 font-semibold text-right">
                  Dispatch
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E0D8]">
              {visibleRows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-[#F7F6F2]/70 transition-colors duration-150"
                >
                  <td className="py-4 px-5">
                    <div className="font-display font-bold text-base text-[#141517]">
                      {row.route}
                    </div>
                  </td>
                  <td className="py-4 px-5 font-mono text-xs text-neutral-600 tabular-nums">
                    {row.distanceTime}
                  </td>
                  <td className="py-4 px-5 text-right font-mono text-base font-bold text-[#141517] tabular-nums">
                    {row.sedanFare}
                  </td>
                  <td className="py-4 px-5 text-right font-mono text-base font-bold text-[#141517] tabular-nums">
                    {row.suvFare}
                  </td>
                  <td className="py-4 px-5 text-right">
                    <div className="inline-flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onCustomizeRow(row)}
                        title="Load route into Quick Fare Inquiry"
                        className="min-h-[36px] px-2.5 py-1.5 rounded-md border border-[#E2E0D8] bg-white hover:border-[#141517] text-neutral-700 hover:text-[#141517] text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517]"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        <span>Quote</span>
                      </button>
                      <a
                        href={buildRowWhatsappHref(row)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[36px] px-3.5 py-1.5 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517]"
                      >
                        <span>Book</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile Stacked Timetable */}
          <div className="md:hidden divide-y divide-[#E2E0D8]">
            {visibleRows.map((row) => (
              <div key={row.id} className="p-4 space-y-3">
                <div>
                  <h3 className="font-display font-bold text-base text-[#141517]">
                    {row.route}
                  </h3>
                  <p className="font-mono text-xs text-neutral-600 mt-1 tabular-nums">
                    {row.distanceTime}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 py-2.5 px-3 bg-[#F7F6F2] border border-[#E2E0D8] rounded-md">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Sedan (Dzire)
                    </span>
                    <span className="font-mono text-base font-bold text-[#141517] tabular-nums">
                      {row.sedanFare}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      SUV (Ertiga)
                    </span>
                    <span className="font-mono text-base font-bold text-[#141517] tabular-nums">
                      {row.suvFare}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={buildRowWhatsappHref(row)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[42px] px-4 py-2 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onCustomizeRow(row)}
                    className="min-h-[42px] px-3 py-2 rounded-md border border-[#E2E0D8] bg-white hover:border-[#141517] text-neutral-700 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Quote</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="font-mono text-xs text-neutral-600 mt-4">
          *Indicative one-way fares. State tax, toll &amp; parking charged at
          actuals.
        </p>
      </div>
    </section>
  );
}
