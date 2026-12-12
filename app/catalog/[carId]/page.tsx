import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import BookingForm from '@/components/BookingForm/BookingForm';
import CarDetails from '@/components/CarDetails/CarDetails';
import { getCar } from '@/lib/getCar';
import { OPEN_GRAPH_BASE } from '@/lib/seo';
import css from './page.module.css';

export async function generateMetadata({
  params,
}: PageProps<'/catalog/[carId]'>): Promise<Metadata> {
  const { carId } = await params;
  const car = await getCar(carId);

  if (!car) return { title: 'Car not found' };

  const title = `${car.brand} ${car.model}, ${car.year}`;
  const description = `${car.description} Rent for $${car.rentalPrice}/hour in ${car.location.city}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/catalog/${car.id}`,
    },
    openGraph: {
      ...OPEN_GRAPH_BASE,
      url: `/catalog/${car.id}`,
      title: `${title} | RentalCar`,
      description,
      images: [{ url: car.img, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | RentalCar`,
      description,
      images: [car.img],
    },
  };
}

export default async function CarPage({ params }: PageProps<'/catalog/[carId]'>) {
  const { carId } = await params;
  const car = await getCar(carId);

  if (!car) notFound();

  return (
    <main className={css.main}>
      <div className={css.container}>
        <div className={css.leftColumn}>
          <div className={css.imageWrapper}>
            <Image
              src={car.img}
              alt={`${car.brand} ${car.model}, ${car.year}`}
              fill
              preload
              sizes="640px"
              className={css.image}
            />
          </div>
          <BookingForm carId={car.id} />
        </div>

        <CarDetails car={car} />
      </div>
    </main>
  );
}
