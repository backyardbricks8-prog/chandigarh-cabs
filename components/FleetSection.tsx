'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { CarFront, MessageCircle } from 'lucide-react';
import dzireStudioImg from '@/src/assets/images/studio_blue_dzire_1797602937613.jpg';
import ertigaStudioImg from '@/src/assets/images/studio_grey_ertiga_1797602938204.jpg';
import crystaHillImg from '@/src/assets/images/fleet_premium_crysta_1797601788257.jpg';
import {
  CAB_OPTIONS,
  type CabTypeId,
  buildWhatsAppUrl,
} from '@/lib/taxi-data';

const FLEET_MEDIA: Record<CabTypeId, { src: StaticImageData; alt: string }> = {
  sedan: {
    src: dzireStudioImg,
    alt: 'Blue Maruti Swift Dzire 4-seater AC sedan on neutral stone studio backdrop',
  },
  suv: {
    src: ertigaStudioImg,
    alt: 'Metallic grey Maruti Ertiga 6-seater dual AC MUV on neutral stone studio backdrop',
  },
  crysta: {
    src: crystaHillImg,
    alt: 'White Toyota Innova Crysta 7-seater touring MPV on mountain highway overlook',
  },
};

interface FleetSectionProps {
  onSelectCab: (cabId: CabTypeId) => void;
}

export default function FleetSection({ onSelectCab }: FleetSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="fleet"
      className="py-14 sm:py-20 bg-[#F7F6F2] border-b border-[#E2E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-[#E59500] font-semibold">
            OWNER-OPERATED VEHICLES
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141517] mt-1 text-balance">
            Fleet Lineup
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2 leading-relaxed">
            Commercial yellow-plate vehicles maintained out of Sector 34C,
            Chandigarh for highway and mountain dispatches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAB_OPTIONS.map((cab) => {
            const media = FLEET_MEDIA[cab.id];
            const imgFailed = Boolean(failedImages[cab.id]);
            const bookHref = buildWhatsAppUrl(
              `Hello Chandigarh Taxi Service, I would like to book the ${cab.name} (${cab.tag}). Please share rates and availability.`
            );

            return (
              <article
                key={cab.id}
                className="bg-white border border-[#E2E0D8] rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Distinct Framing for Studio vs Outdoor Photography */}
                  <div
                    className={`relative w-full aspect-4/3 border-b border-[#E2E0D8] overflow-hidden ${
                      cab.studioFraming === 'contain'
                        ? 'bg-[#EFECE6]'
                        : 'bg-[#141517]'
                    }`}
                  >
                    {!imgFailed ? (
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [cab.id]: true,
                          }))
                        }
                        className={
                          cab.studioFraming === 'contain'
                            ? 'object-contain p-3'
                            : 'object-cover object-center'
                        }
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-neutral-700">
                        <CarFront className="w-9 h-9 text-[#141517] mb-2" />
                        <span className="font-display text-sm font-semibold">
                          {cab.name}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E59500]">
                      {cab.tag}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#141517] tracking-tight mt-1">
                      {cab.name}
                    </h3>
                    <p className="font-mono text-xs text-neutral-600 mt-1.5 tabular-nums">
                      {cab.specs}
                    </p>
                    <p className="text-sm text-neutral-700 mt-3 leading-relaxed">
                      {cab.note}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-[#E2E0D8] flex items-center gap-2.5">
                  <a
                    href={bookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-4 py-2.5 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{cab.ctaLabel}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectCab(cab.id)}
                    className="min-h-[44px] px-3.5 py-2.5 rounded-md border border-[#E2E0D8] bg-white hover:border-[#141517] text-[#141517] text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517]"
                  >
                    Estimate
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
