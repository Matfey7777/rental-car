import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, OPEN_GRAPH_BASE } from '@/lib/seo';
import CatalogClient from './CatalogClient';
import css from './page.module.css';

const DESCRIPTION = 'Browse available rental cars and filter them by brand, price and mileage.';

export const metadata: Metadata = {
  title: 'Catalog',
  description: DESCRIPTION,
  alternates: {
    canonical: '/catalog',
  },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: '/catalog',
    title: 'Car catalog | RentalCar',
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Car catalog | RentalCar',
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function CatalogPage() {
  return (
    <main className={css.main}>
      <section className={css.section}>
        <h1 className="visually-hidden">Car catalog</h1>
        <CatalogClient />
      </section>
    </main>
  );
}
