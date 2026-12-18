import TaxiLandingPage from '@/components/TaxiLandingPage';

export const dynamic = 'force-dynamic';

const TAXI_SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'TaxiService',
  name: 'Chandigarh Taxi Service',
  description:
    'One-way outstation cab and airport taxi dispatch service in Sector 34C, Chandigarh serving Delhi NCR, Shimla, Manali, Amritsar, and Chandigarh Airport (IXC).',
  telephone: '+919115115225',
  url: process.env.APP_URL || 'https://ais-dev-mpzhxdmngdtwnv6to6zcpl-643939042878.asia-southeast1.run.app',
  priceRange: '₹699 - ₹5999',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop No 5775, Sector 34C, Sector 34',
    addressLocality: 'Chandigarh',
    addressRegion: 'CH',
    postalCode: '160022',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Chandigarh' },
    { '@type': 'City', name: 'Mohali' },
    { '@type': 'City', name: 'Panchkula' },
    { '@type': 'City', name: 'New Delhi' },
    { '@type': 'City', name: 'Shimla' },
    { '@type': 'City', name: 'Manali' },
    { '@type': 'City', name: 'Amritsar' },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '96',
    bestRating: '5',
    worstRating: '1',
  },
};

export default function HomePage() {
  const defaultDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(TAXI_SERVICE_SCHEMA),
        }}
      />
      <TaxiLandingPage defaultDate={defaultDate} />
    </>
  );
}
