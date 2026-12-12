import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/Header/Header';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';
import { OPEN_GRAPH_BASE } from '@/lib/seo';
import './globals.css';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  display: 'swap',
});

const SITE_URL = 'https://rental-car-phi-nine.vercel.app';
const SITE_TITLE = 'RentalCar — Find your perfect rental car';
const SITE_DESCRIPTION =
  'Reliable and budget-friendly car rentals for any journey. Browse the catalog, filter cars by brand, price and mileage, and book your car online.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | RentalCar',
  },
  description: SITE_DESCRIPTION,
  applicationName: 'RentalCar',
  keywords: [
    'RentalCar',
    'car rental',
    'rent a car',
    'car hire',
    'car catalog',
    'book a car',
    'Ukraine',
  ],
  authors: [{ name: 'Matfey Mushegian', url: 'https://github.com/Matfey7777' }],
  creator: 'Matfey Mushegian',
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: '/',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: '#00aad4',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <TanStackProvider>
          <Header />
          {children}
        </TanStackProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 5000,
            style: { fontFamily: 'inherit', color: 'var(--color-main)' },
            success: { iconTheme: { primary: '#00aad4', secondary: '#ffffff' } },
          }}
        />
      </body>
    </html>
  );
}
