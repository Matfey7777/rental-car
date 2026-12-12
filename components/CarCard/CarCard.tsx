import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/lib/api";
import styles from "./CarCard.module.css";

function formatType(type: string) {
  return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
}

function formatMileage(mileage: number) {
  return mileage.toLocaleString("en-US");
}

export default function CarCard({ car }: { car: Car }) {
  const title = `${car.brand} ${car.model}, ${car.year}`;

  return (
    <li className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={car.img}
          alt={title}
          fill
          sizes="(max-width: 560px) 100vw, (max-width: 800px) 50vw, (max-width: 1100px) 33vw, 25vw"
          className={styles.image}
        />
      </div>

      <div className={styles.details}>
        <div className={styles.titleRow}>
          <h2 title={title}>
            {car.brand} <span>{car.model}</span>, {car.year}
          </h2>
          <p>${car.rentalPrice}</p>
        </div>

        <div className={styles.meta}>
          <ul className={styles.metaRow}>
            <li>{car.location.city}</li>
            <li>{car.location.country}</li>
            <li title={car.rentalCompany}><span className={styles.truncate}>{car.rentalCompany}</span></li>
          </ul>
          <ul className={styles.metaRow}>
            <li>{formatType(car.type)}</li>
            <li>{formatMileage(car.mileage)} km</li>
          </ul>
        </div>
      </div>

      <Link href={`/catalog/${car.id}`} className={styles.button}>
        Read more
      </Link>
    </li>
  );
}
