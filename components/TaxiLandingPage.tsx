'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Header from '@/components/Header';
import HeroQuoteSection from '@/components/HeroQuoteSection';
import RoutesSection from '@/components/RoutesSection';
import FleetSection from '@/components/FleetSection';
import ReviewsSection from '@/components/ReviewsSection';
import SeoCorridorsSection from '@/components/SeoCorridorsSection';
import FooterSection from '@/components/FooterSection';
import MobileStickyBar from '@/components/MobileStickyBar';
import {
  type TripType,
  type CabTypeId,
  type DestinationId,
  type TariffRow,
  CAB_OPTIONS,
  DESTINATION_PRESETS,
  estimateFare,
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
} from '@/lib/taxi-data';

interface TaxiLandingPageProps {
  defaultDate: string;
}

export default function TaxiLandingPage({ defaultDate }: TaxiLandingPageProps) {
  const [tripType, setTripType] = useState<TripType>('one-way');
  const [pickupCity, setPickupCity] = useState<string>('Chandigarh');
  const [destinationId, setDestinationId] = useState<DestinationId>('delhi');
  const [customDestination, setCustomDestination] = useState<string>('');
  const [cabType, setCabType] = useState<CabTypeId>('sedan');
  const [pickupDate, setPickupDate] = useState<string>(defaultDate);
  const minDate = defaultDate;

  const scrollToQuoteWidget = () => {
    const el = document.getElementById('quote-widget');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleCustomizeRow = (row: TariffRow) => {
    setTripType(row.tripType);
    setDestinationId(row.destinationId);
    scrollToQuoteWidget();
  };

  const handleSelectCab = (cabId: CabTypeId) => {
    setCabType(cabId);
    scrollToQuoteWidget();
  };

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

  const stickyWhatsappHref = buildWhatsAppUrl(
    formatBookingWhatsAppMessage({
      tripType,
      pickupCity,
      destinationLabel,
      cabLabel: selectedCab.name,
      pickupDate,
      estimatedFare: estimate.fareLabel,
    })
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#141517]">
        <Header />

        <main className="flex-1">
          <HeroQuoteSection
            tripType={tripType}
            onTripTypeChange={setTripType}
            pickupCity={pickupCity}
            onPickupCityChange={setPickupCity}
            destinationId={destinationId}
            onDestinationIdChange={setDestinationId}
            customDestination={customDestination}
            onCustomDestinationChange={setCustomDestination}
            cabType={cabType}
            onCabTypeChange={setCabType}
            pickupDate={pickupDate}
            onPickupDateChange={setPickupDate}
            minDate={minDate}
          />

          <RoutesSection onCustomizeRow={handleCustomizeRow} />

          <FleetSection onSelectCab={handleSelectCab} />

          <ReviewsSection />

          <SeoCorridorsSection />
        </main>

        <FooterSection />

        <MobileStickyBar whatsappHref={stickyWhatsappHref} />
      </div>
    </MotionConfig>
  );
}
