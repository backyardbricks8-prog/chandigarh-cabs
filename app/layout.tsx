import type { Metadata } from 'next';
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const appUrl = process.env.APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: 'Chandigarh Taxi Service — One-Way Outstation Cab Dispatch',
  description:
    '5.0 Rated One-Way Cab & Outstation Taxi Service in Sector 34C, Chandigarh. Direct dispatch to Delhi Airport, Shimla, Manali, Amritsar & IXC Airport.',
  keywords: [
    'Chandigarh taxi service',
    'one way cab Chandigarh to Delhi',
    'Chandigarh to Delhi IGI airport taxi',
    'Chandigarh to Shimla one way cab',
    'Chandigarh to Manali outstation taxi',
    'Chandigarh to Amritsar cab',
    'Chandigarh Airport IXC taxi',
    'Sector 34 Chandigarh taxi service',
  ],
  alternates: {
    canonical: '/',
  },
  other: {
    'geo.region': 'IN-CH',
    'geo.placename': 'Sector 34, Chandigarh',
    'geo.position': '30.7226;76.7689',
    ICBM: '30.7226, 76.7689',
  },
  openGraph: {
    title: 'Chandigarh Taxi Service — One-Way Outstation Cab Dispatch',
    description:
      'One-way outstation cabs from Sector 34C, Chandigarh. Zero return-trip charges on drops to Delhi Airport, Shimla, Manali, Amritsar & IXC Airport.',
    type: 'website',
    siteName: 'Chandigarh Taxi Service',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chandigarh Taxi Service — One-Way Outstation Cab Dispatch',
    description:
      'Direct owner-operated dispatch from Sector 34, Chandigarh with verified highway drivers.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#F7F6F2] text-[#141517] font-sans antialiased selection:bg-[#E59500]/25 selection:text-[#141517]"
      >
        {children}
      </body>
    </html>
  );
}
