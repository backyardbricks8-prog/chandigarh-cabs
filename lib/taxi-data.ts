export type TripType = 'one-way' | 'round-trip' | 'airport';

export type CabTypeId = 'sedan' | 'suv' | 'crysta';

export type DestinationId =
  | 'delhi'
  | 'shimla'
  | 'manali'
  | 'amritsar'
  | 'airport-ixc'
  | 'kasol'
  | 'dharamshala'
  | 'custom';

export interface CabOption {
  id: CabTypeId;
  name: string;
  shortLabel: string;
  tag: string;
  specs: string;
  note: string;
  ctaLabel: string;
  studioFraming: 'contain' | 'cover';
  multiplier: number;
  airportFare: number;
}

export interface TariffRow {
  id: string;
  destinationId: DestinationId;
  tripType: TripType;
  category: 'hills' | 'ncr' | 'punjab';
  route: string;
  distanceTime: string;
  highwayCode: string;
  sedanFare: string;
  suvFare: string;
  numericSedanFare: number;
  numericSuvFare: number;
}

export interface TestimonialData {
  id: string;
  text: string;
  meta: string;
}

export const BUSINESS_INFO = {
  brandName: 'Chandigarh Taxi Service',
  subBrand: 'One Way Cab & Outstation Dispatch',
  address: 'Shop No 5775, Sector 34C, Sector 34, Chandigarh 160022',
  phoneDisplay: '+91 91151 15225',
  telHref: 'tel:+919115115225',
  whatsappNumber: '919115115225',
  googleRating: '5.0 Rating (96 Verified Reviews)',
  operatingHours: 'Mon–Sat: 24 Hours Dispatch | Sun: 09:00 AM – 05:00 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shop+No+5775+Sector+34C+Sector+34+Chandigarh+160022',
} as const;

export const CAB_OPTIONS: CabOption[] = [
  {
    id: 'sedan',
    name: 'Maruti Swift Dzire',
    shortLabel: 'Swift Dzire',
    tag: '4 SEATER • AC SEDAN',
    specs: '4 Pax • 2 Large Bags • Highway & Airport',
    note: 'Best for solo flyers, couples, and quick Delhi NCR drops.',
    ctaLabel: 'Book Dzire',
    studioFraming: 'contain',
    multiplier: 1,
    airportFare: 699,
  },
  {
    id: 'suv',
    name: 'Maruti Ertiga',
    shortLabel: 'Maruti Ertiga',
    tag: '6 SEATER • DUAL AC MUV',
    specs: '6 Pax • 3 Bags • Rear AC Vents',
    note: 'Practical family choice for Amritsar, Shimla, and group travel.',
    ctaLabel: 'Book Ertiga',
    studioFraming: 'contain',
    multiplier: 1.4,
    airportFare: 1099,
  },
  {
    id: 'crysta',
    name: 'Toyota Innova Crysta',
    shortLabel: 'Innova Crysta',
    tag: '6/7 SEATER • CAPTAIN SEATS',
    specs: '6-7 Pax • 4 Bags • Hill & Executive',
    note: 'Built for steep Himachal climbs to Manali and long corporate tours.',
    ctaLabel: 'Book Crysta',
    studioFraming: 'cover',
    multiplier: 1.7,
    airportFare: 1499,
  },
];

export interface DestinationPreset {
  id: DestinationId;
  label: string;
  distanceLabel: string;
  durationLabel: string;
  highwayLabel: string;
  sedanOneWayFare: number | null;
  suvOneWayFare: number | null;
  sedanRoundTripFare: number | null;
}

export const DESTINATION_PRESETS: DestinationPreset[] = [
  {
    id: 'delhi',
    label: 'Delhi / IGI Airport (T1, T2, T3)',
    distanceLabel: '250 km',
    durationLabel: '~4.5 hrs',
    highwayLabel: 'NH-44',
    sedanOneWayFare: 2499,
    suvOneWayFare: 3499,
    sedanRoundTripFare: 4699,
  },
  {
    id: 'shimla',
    label: 'Shimla',
    distanceLabel: '115 km',
    durationLabel: '~3.5 hrs',
    highwayLabel: 'NH-5',
    sedanOneWayFare: 1999,
    suvOneWayFare: 2799,
    sedanRoundTripFare: 3799,
  },
  {
    id: 'manali',
    label: 'Manali',
    distanceLabel: '310 km',
    durationLabel: '~7.5 hrs',
    highwayLabel: 'NH-3',
    sedanOneWayFare: 4499,
    suvOneWayFare: 5999,
    sedanRoundTripFare: 8499,
  },
  {
    id: 'amritsar',
    label: 'Amritsar',
    distanceLabel: '230 km',
    durationLabel: '~4 hrs',
    highwayLabel: 'NH-3',
    sedanOneWayFare: 2799,
    suvOneWayFare: 3799,
    sedanRoundTripFare: 5199,
  },
  {
    id: 'airport-ixc',
    label: 'Chandigarh Airport (IXC)',
    distanceLabel: 'Tricity',
    durationLabel: '25–40 mins',
    highwayLabel: 'IXC',
    sedanOneWayFare: 699,
    suvOneWayFare: 1099,
    sedanRoundTripFare: 1299,
  },
  {
    id: 'kasol',
    label: 'Kasol / Kullu',
    distanceLabel: '285 km',
    durationLabel: '~7 hrs',
    highwayLabel: 'NH-3',
    sedanOneWayFare: 4299,
    suvOneWayFare: 5799,
    sedanRoundTripFare: 7999,
  },
  {
    id: 'dharamshala',
    label: 'Dharamshala / McLeodGanj',
    distanceLabel: '245 km',
    durationLabel: '~5.5 hrs',
    highwayLabel: 'NH-503',
    sedanOneWayFare: 3699,
    suvOneWayFare: 4999,
    sedanRoundTripFare: 6899,
  },
  {
    id: 'custom',
    label: 'Other City / Custom Route',
    distanceLabel: 'Custom',
    durationLabel: 'Outstation',
    highwayLabel: 'Custom',
    sedanOneWayFare: null,
    suvOneWayFare: null,
    sedanRoundTripFare: null,
  },
];

export const TARIFF_ROWS: TariffRow[] = [
  {
    id: 'row-delhi',
    destinationId: 'delhi',
    tripType: 'one-way',
    category: 'ncr',
    route: 'Chandigarh → Delhi / IGI Airport (T1, T2, T3)',
    distanceTime: '250 km • ~4.5 hrs via NH-44',
    highwayCode: 'NH-44',
    sedanFare: '₹2,499',
    suvFare: '₹3,499',
    numericSedanFare: 2499,
    numericSuvFare: 3499,
  },
  {
    id: 'row-shimla',
    destinationId: 'shimla',
    tripType: 'one-way',
    category: 'hills',
    route: 'Chandigarh → Shimla',
    distanceTime: '115 km • ~3.5 hrs via NH-5',
    highwayCode: 'NH-5',
    sedanFare: '₹1,999',
    suvFare: '₹2,799',
    numericSedanFare: 1999,
    numericSuvFare: 2799,
  },
  {
    id: 'row-manali',
    destinationId: 'manali',
    tripType: 'one-way',
    category: 'hills',
    route: 'Chandigarh → Manali',
    distanceTime: '310 km • ~7.5 hrs via NH-3',
    highwayCode: 'NH-3',
    sedanFare: '₹4,499',
    suvFare: '₹5,999',
    numericSedanFare: 4499,
    numericSuvFare: 5999,
  },
  {
    id: 'row-amritsar',
    destinationId: 'amritsar',
    tripType: 'one-way',
    category: 'punjab',
    route: 'Chandigarh → Amritsar',
    distanceTime: '230 km • ~4 hrs via NH-3',
    highwayCode: 'NH-3',
    sedanFare: '₹2,799',
    suvFare: '₹3,799',
    numericSedanFare: 2799,
    numericSuvFare: 3799,
  },
  {
    id: 'row-ixc',
    destinationId: 'airport-ixc',
    tripType: 'airport',
    category: 'ncr',
    route: 'Chandigarh Airport (IXC) Local Transfer',
    distanceTime: 'Chandigarh • Mohali • Panchkula',
    highwayCode: 'IXC',
    sedanFare: '₹699',
    suvFare: '₹1,099',
    numericSedanFare: 699,
    numericSuvFare: 1099,
  },
];

export const TESTIMONIALS: TestimonialData[] = [
  {
    id: 'rev-1',
    text: 'Booked a 4 AM one-way cab from Sector 34 to Delhi T3. Driver reached 15 minutes early, car was clean, and there was zero haggling over tolls.',
    meta: 'DELHI AIRPORT DROP • VERIFIED GOOGLE REVIEW',
  },
  {
    id: 'rev-2',
    text: 'Took their Innova Crysta for a family trip to Manali. Very calm driver on mountain curves and honest per-day billing.',
    meta: 'MANALI OUTSTATION • VERIFIED GOOGLE REVIEW',
  },
  {
    id: 'rev-3',
    text: 'Reliable service for Chandigarh to Amritsar. Upfront rate shared on WhatsApp before the trip started.',
    meta: 'AMRITSAR ONE-WAY • VERIFIED GOOGLE REVIEW',
  },
];

export function estimateFare(params: {
  tripType: TripType;
  destinationId: DestinationId;
  cabType: CabTypeId;
}): {
  fareLabel: string;
  fareSubnote: string;
  distanceLabel: string;
  durationLabel: string;
  highwayLabel: string;
} {
  const { tripType, destinationId, cabType } = params;
  const cab = CAB_OPTIONS.find((c) => c.id === cabType) ?? CAB_OPTIONS[0];
  const preset =
    DESTINATION_PRESETS.find((d) => d.id === destinationId) ??
    DESTINATION_PRESETS[0];

  if (tripType === 'airport' && destinationId === 'airport-ixc') {
    return {
      fareLabel: `₹${cab.airportFare.toLocaleString('en-IN')}`,
      fareSubnote: 'Flat Tricity IXC terminal rate · No waiting surge',
      distanceLabel: preset.distanceLabel,
      durationLabel: preset.durationLabel,
      highwayLabel: preset.highwayLabel,
    };
  }

  if (destinationId === 'custom') {
    return {
      fareLabel: 'Custom Quote',
      fareSubnote: `Direct ${cab.shortLabel} dispatch quote via WhatsApp`,
      distanceLabel: preset.distanceLabel,
      durationLabel: preset.durationLabel,
      highwayLabel: preset.highwayLabel,
    };
  }

  if (tripType === 'one-way' || tripType === 'airport') {
    if (cabType === 'sedan' && preset.sedanOneWayFare) {
      return {
        fareLabel: `₹${preset.sedanOneWayFare.toLocaleString('en-IN')}`,
        fareSubnote:
          'Indicative one-way base fare · Toll & state tax at actuals',
        distanceLabel: preset.distanceLabel,
        durationLabel: preset.durationLabel,
        highwayLabel: preset.highwayLabel,
      };
    }
    if (cabType === 'suv' && preset.suvOneWayFare) {
      return {
        fareLabel: `₹${preset.suvOneWayFare.toLocaleString('en-IN')}`,
        fareSubnote:
          'Indicative one-way base fare · Toll & state tax at actuals',
        distanceLabel: preset.distanceLabel,
        durationLabel: preset.durationLabel,
        highwayLabel: preset.highwayLabel,
      };
    }
  }

  const base =
    tripType === 'round-trip'
      ? preset.sedanRoundTripFare
      : preset.sedanOneWayFare;

  if (!base) {
    return {
      fareLabel: 'Custom Quote',
      fareSubnote: 'Instant rate confirmation via Sector 34 dispatch desk',
      distanceLabel: preset.distanceLabel,
      durationLabel: preset.durationLabel,
      highwayLabel: preset.highwayLabel,
    };
  }

  const computed = Math.round((base * cab.multiplier) / 100) * 100 - 1;
  return {
    fareLabel: `₹${computed.toLocaleString('en-IN')}`,
    fareSubnote:
      tripType === 'round-trip'
        ? 'Round-trip base estimate · Flexible return schedule'
        : 'Indicative one-way base fare · Toll & state tax at actuals',
    distanceLabel: preset.distanceLabel,
    durationLabel: preset.durationLabel,
    highwayLabel: preset.highwayLabel,
  };
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function formatBookingWhatsAppMessage(params: {
  tripType: TripType;
  pickupCity: string;
  destinationLabel: string;
  cabLabel: string;
  pickupDate: string;
  estimatedFare: string;
}): string {
  const tripLabel =
    params.tripType === 'one-way'
      ? 'One-Way Drop'
      : params.tripType === 'round-trip'
        ? 'Round Trip'
        : 'IXC Airport';

  const lines = [
    `Hello Chandigarh Taxi Service, I need a cab quote:`,
    ``,
    `Trip Type: ${tripLabel}`,
    `Pickup: ${params.pickupCity.trim() || 'Chandigarh'}`,
    `Drop: ${params.destinationLabel}`,
    `Car Class: ${params.cabLabel}`,
    `Travel Date: ${params.pickupDate || 'Flexible'}`,
    `Tariff Sheet Estimate: ${params.estimatedFare}`,
    ``,
    `Please confirm vehicle availability and final fare.`,
  ];

  return lines.join('\n');
}
