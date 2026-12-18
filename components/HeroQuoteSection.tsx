'use client';

import { useState, useRef, type MouseEvent } from 'react';
import { MessageSquare, Copy, Check } from 'lucide-react';
import {
  type TripType,
  type CabTypeId,
  type DestinationId,
  CAB_OPTIONS,
  DESTINATION_PRESETS,
  estimateFare,
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
} from '@/lib/taxi-data';

interface HeroQuoteSectionProps {
  tripType: TripType;
  onTripTypeChange: (value: TripType) => void;
  pickupCity: string;
  onPickupCityChange: (value: string) => void;
  destinationId: DestinationId;
  onDestinationIdChange: (value: DestinationId) => void;
  customDestination: string;
  onCustomDestinationChange: (value: string) => void;
  cabType: CabTypeId;
  onCabTypeChange: (value: CabTypeId) => void;
  pickupDate: string;
  onPickupDateChange: (value: string) => void;
  minDate: string;
}

const TRIP_TABS: { id: TripType; label: string }[] = [
  { id: 'one-way', label: 'One-Way' },
  { id: 'round-trip', label: 'Round Trip' },
  { id: 'airport', label: 'Airport' },
];

export default function HeroQuoteSection({
  tripType,
  onTripTypeChange,
  pickupCity,
  onPickupCityChange,
  destinationId,
  onDestinationIdChange,
  customDestination,
  onCustomDestinationChange,
  cabType,
  onCabTypeChange,
  pickupDate,
  onPickupDateChange,
  minDate,
}: HeroQuoteSectionProps) {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const pickupInputRef = useRef<HTMLInputElement>(null);
  const customDestInputRef = useRef<HTMLInputElement>(null);

  const selectedCab =
    CAB_OPTIONS.find((c) => c.id === cabType) ?? CAB_OPTIONS[0];
  const selectedPreset =
    DESTINATION_PRESETS.find((d) => d.id === destinationId) ??
    DESTINATION_PRESETS[0];

  const destinationLabel =
    destinationId === 'custom'
      ? customDestination.trim() || 'Custom Outstation Destination'
      : selectedPreset.label;

  const estimate = estimateFare({
    tripType,
    destinationId,
    cabType,
  });

  const whatsappMessage = formatBookingWhatsAppMessage({
    tripType,
    pickupCity,
    destinationLabel,
    cabLabel: selectedCab.name,
    pickupDate,
    estimatedFare: estimate.fareLabel,
  });

  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  const handleTripTabClick = (nextTrip: TripType) => {
    setValidationError(null);
    onTripTypeChange(nextTrip);
    if (
      nextTrip === 'airport' &&
      destinationId !== 'airport-ixc' &&
      destinationId !== 'delhi'
    ) {
      onDestinationIdChange('airport-ixc');
    } else if (nextTrip !== 'airport' && destinationId === 'airport-ixc') {
      onDestinationIdChange('delhi');
    }
  };

  const handleWhatsAppClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!pickupCity.trim()) {
      e.preventDefault();
      setValidationError('Enter a pickup sector or city in Tricity.');
      pickupInputRef.current?.focus();
      return;
    }
    if (destinationId === 'custom' && !customDestination.trim()) {
      e.preventDefault();
      setValidationError('Enter your destination city.');
      customDestInputRef.current?.focus();
      return;
    }
    setValidationError(null);
  };

  const handleCopySummary = async () => {
    if (!pickupCity.trim()) {
      setValidationError('Enter a pickup sector or city first.');
      pickupInputRef.current?.focus();
      return;
    }
    if (destinationId === 'custom' && !customDestination.trim()) {
      setValidationError('Enter your destination city first.');
      customDestInputRef.current?.focus();
      return;
    }
    setValidationError(null);
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="top"
      className="bg-[#F7F6F2] border-b border-[#E2E0D8] py-10 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 lg:pr-8 lg:border-r lg:border-[#E2E0D8] space-y-6">
            <div className="font-mono text-xs uppercase tracking-widest text-stone-600">
              CHANDIGARH TRICITY • DELHI NCR • HIMACHAL • PUNJAB
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-[#141517] text-balance">
              One-Way Outstation Cabs From Chandigarh. Pay Only For Your Drop.
            </h1>

            <p className="text-stone-700 text-base sm:text-lg leading-relaxed max-w-2xl">
              Zero return-trip charges on single-side drops to Delhi IGI
              Airport, Shimla, Manali, and Amritsar. Direct owner-operated
              dispatch from Sector 34 with verified highway drivers.
            </p>

            {/* Clean Proof Strip Separated by 1px Rules */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[#E2E0D8] py-4 gap-4">
              <div>
                <div className="font-mono font-semibold text-base sm:text-lg text-[#141517] tabular-nums">
                  5.0 ★ Google
                </div>
                <div className="text-xs text-stone-500 mt-0.5">
                  96 Verified Reviews
                </div>
              </div>
              <div className="sm:border-l sm:border-[#E2E0D8] sm:pl-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E2E0D8]">
                <div className="font-mono font-semibold text-base sm:text-lg text-[#141517]">
                  One-Way Billing
                </div>
                <div className="text-xs text-stone-500 mt-0.5">
                  No Return Fare
                </div>
              </div>
              <div className="sm:border-l sm:border-[#E2E0D8] sm:pl-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E2E0D8]">
                <div className="font-mono font-semibold text-base sm:text-lg text-[#141517]">
                  Tricity Pickup
                </div>
                <div className="text-xs text-stone-500 mt-0.5">
                  CHD • Mohali • PKL
                </div>
              </div>
            </div>

            {/* Direct Hours Note */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-stone-600 pt-1 tabular-nums">
              <span>MON–SAT: 24 HRS OPEN</span>
              <span aria-hidden="true">•</span>
              <span>SUN: 09:00 AM – 05:00 PM</span>
            </div>
          </div>

          {/* Right Column: Dispatch Fare Inquiry Slip (5 cols) */}
          <div className="lg:col-span-5">
            <div
              id="quote-widget"
              className="bg-white border border-[#141517] rounded-lg p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-2 pb-4 mb-4 border-b border-[#E2E0D8]">
                <div>
                  <h2 className="font-display font-bold text-lg text-[#141517]">
                    Quick Fare Inquiry
                  </h2>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Direct quote from Sector 34 dispatch desk
                  </p>
                </div>
                <span className="font-mono text-[11px] font-semibold text-stone-600 tabular-nums whitespace-nowrap">
                  SLIP #01
                </span>
              </div>

              {/* Segmented Trip Selector */}
              <div
                role="tablist"
                aria-label="Trip type"
                className="grid grid-cols-3 border border-[#E2E0D8] rounded-md p-0.5 bg-[#F7F6F2] mb-4"
              >
                {TRIP_TABS.map((tab) => {
                  const active = tripType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleTripTabClick(tab.id)}
                      className={`min-h-[38px] px-2 py-1.5 font-mono text-xs font-medium rounded-xs whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] ${
                        active
                          ? 'bg-[#141517] text-white'
                          : 'text-stone-600 hover:text-[#141517]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3.5">
                <div>
                  <label
                    htmlFor="pickup-city"
                    className="block font-mono text-[11px] uppercase tracking-wider text-stone-600 mb-1"
                  >
                    Pickup Sector / City
                  </label>
                  <input
                    ref={pickupInputRef}
                    id="pickup-city"
                    type="text"
                    value={pickupCity}
                    onChange={(e) => {
                      onPickupCityChange(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder="e.g. Sector 34, Chandigarh"
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F7F6F2] border border-[#E2E0D8] rounded-md focus:outline-none focus:border-[#141517] focus:bg-white font-medium transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="drop-destination"
                    className="block font-mono text-[11px] uppercase tracking-wider text-stone-600 mb-1"
                  >
                    Drop Destination
                  </label>
                  <select
                    id="drop-destination"
                    value={destinationId}
                    onChange={(e) => {
                      onDestinationIdChange(e.target.value as DestinationId);
                      if (validationError) setValidationError(null);
                    }}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F7F6F2] border border-[#E2E0D8] rounded-md focus:outline-none focus:border-[#141517] focus:bg-white font-medium transition-colors"
                  >
                    {DESTINATION_PRESETS.map((dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.label}
                      </option>
                    ))}
                  </select>

                  {destinationId === 'custom' && (
                    <div className="mt-2">
                      <label htmlFor="custom-destination" className="sr-only">
                        Enter destination city
                      </label>
                      <input
                        ref={customDestInputRef}
                        id="custom-destination"
                        type="text"
                        value={customDestination}
                        onChange={(e) => {
                          onCustomDestinationChange(e.target.value);
                          if (validationError) setValidationError(null);
                        }}
                        placeholder="Enter destination city..."
                        className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F7F6F2] border border-[#E2E0D8] rounded-md focus:outline-none focus:border-[#141517] focus:bg-white font-medium transition-colors"
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="car-class"
                      className="block font-mono text-[11px] uppercase tracking-wider text-stone-600 mb-1"
                    >
                      Car Class
                    </label>
                    <select
                      id="car-class"
                      value={cabType}
                      onChange={(e) =>
                        onCabTypeChange(e.target.value as CabTypeId)
                      }
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F7F6F2] border border-[#E2E0D8] rounded-md focus:outline-none focus:border-[#141517] focus:bg-white font-medium transition-colors"
                    >
                      {CAB_OPTIONS.map((cab) => (
                        <option key={cab.id} value={cab.id}>
                          {cab.shortLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="travel-date"
                      className="block font-mono text-[11px] uppercase tracking-wider text-stone-600 mb-1"
                    >
                      Travel Date
                    </label>
                    <input
                      id="travel-date"
                      type="date"
                      min={minDate || undefined}
                      value={pickupDate}
                      onChange={(e) => onPickupDateChange(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm font-mono tabular-nums bg-[#F7F6F2] border border-[#E2E0D8] rounded-md focus:outline-none focus:border-[#141517] focus:bg-white font-medium transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Dispatch Fare Readout */}
              <div className="mt-4 p-3.5 bg-[#F7F6F2] border border-[#E2E0D8] rounded-md">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-stone-600">
                  <span>
                    {estimate.highwayLabel} · {estimate.distanceLabel} ·{' '}
                    {estimate.durationLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1 text-stone-600 hover:text-[#141517] py-0.5 px-1.5 rounded-xs hover:bg-[#E2E0D8]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-[#15803D]" />
                        <span className="text-[#15803D]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-baseline justify-between gap-3 mt-1.5">
                  <span className="text-xs font-medium text-stone-700">
                    {selectedCab.shortLabel} Base Fare
                  </span>
                  <span className="font-mono text-2xl font-bold text-[#141517] tabular-nums tracking-tight">
                    {estimate.fareLabel}
                  </span>
                </div>

                <p className="font-mono text-[11px] text-stone-500 mt-1">
                  {estimate.fareSubnote}
                </p>
              </div>

              {validationError && (
                <p
                  role="alert"
                  className="mt-3 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-md px-3 py-2"
                >
                  {validationError}
                </p>
              )}

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="mt-4 w-full min-h-[46px] px-5 py-3 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-2"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap">
                  Send Trip Details on WhatsApp
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
