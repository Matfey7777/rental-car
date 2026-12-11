import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/lib/api";
import styles from "./CarCard.module.css";
function Tags({ items }: { items: string[] }) {
  return (
    <ul className={styles.tags}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
export default function CarCard({ car }: { car: Car }) {
  return (
    <li className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={car.img}
          alt={`${car.brand} ${car.model}`}
          fill
          sizes="(max-width:700px) 100vw, (max-width:1100px) 50vw, 25vw"
          className={styles.image}
        />
      </div>
      <div className={styles.details}>
        <div className={styles.titleRow}>
          <h2>
            {car.brand} <span>{car.model}</span>, {car.year}
          </h2>
          <p>${car.rentalPrice}</p>
        </div>
        <div className={styles.meta}>
          <Tags
            items={[car.location.city, car.location.country, car.rentalCompany]}
          />
          <Tags
            items={[car.type, `${car.mileage.toLocaleString("en-US")} km`]}
          />
        </div>
      </div>
      <Link
        href={`/catalog/${car.id}`}
        rel="noopener noreferrer"
        className={styles.button}
      >
        Read more
      </Link>
    </li>
  );
}
