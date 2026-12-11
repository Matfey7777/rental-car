import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/lib/api";
import styles from "./CarCard.module.css";

type Props = { car: Car };

export default function CarCard({ car }: Props) {
  const location = [car.location?.city, car.location?.country]
    .filter(Boolean)
    .join(" | ");

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={car.img}
          alt={`${car.brand} ${car.model}`}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
          className={styles.image}
        />
      </div>
      <div className={styles.titleRow}>
        <h2>{car.brand} <span>{car.model}</span>, {car.year}</h2>
        <span>${car.rentalPrice}</span>
      </div>
      <div className={styles.meta}>
        <span>{location || car.rentalCompany}</span>
        <span>{car.type}</span>
        <span>{car.mileage.toLocaleString("en-US")} km</span>
      </div>
      <Link
        href={`/catalog/${car.id}`}
        target="_blank"
        rel="noreferrer"
        className={styles.button}
      >
        Read more
      </Link>
    </article>
  );
}
