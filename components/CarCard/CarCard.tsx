import Image from 'next/image';
import Link from 'next/link';
import type { Car } from '@/types/car';
import { formatMileage, formatType } from '@/lib/format';
import css from './CarCard.module.css';

interface CarCardProps {
  car: Car;
  isAboveTheFold?: boolean;
}

export default function CarCard({ car, isAboveTheFold = false }: CarCardProps) {
  const { id, img, brand, model, year, rentalPrice, location, rentalCompany, type, mileage } = car;
  const carName = `${brand} ${model}, ${year}`;

  return (
    <article className={css.card}>
      <div className={css.imageWrapper}>
        <Image
          src={img}
          alt={carName}
          fill
          sizes="244px"
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          className={css.image}
        />
      </div>

      <div className={css.titleRow}>
        <h2 className={css.title} title={carName}>
          {brand} <span className={css.model}>{model}</span>, {year}
        </h2>
        <p className={css.price}>${rentalPrice}</p>
      </div>

      <div className={css.info}>
        <ul className={css.infoRow}>
          <li>{location.city}</li>
          <li>{location.country}</li>
          <li title={rentalCompany}>
            <span className={css.truncate}>{rentalCompany}</span>
          </li>
        </ul>
        <ul className={css.infoRow}>
          <li>{formatType(type)}</li>
          <li>{formatMileage(mileage)} km</li>
        </ul>
      </div>

      <Link
        href={`/catalog/${id}`}
        target="_blank"
        rel="noopener noreferrer"
        prefetch={false}
        className={css.button}
        aria-label={`Read more about ${carName} (opens in a new tab)`}
      >
        Read more
      </Link>
    </article>
  );
}
