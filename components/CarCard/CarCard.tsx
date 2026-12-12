import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/lib/api";
import {formatCarType,formatLocation,formatMileage,formatRentalPrice} from "@/lib/format";
import styles from "./CarCard.module.css";
type Props={car:Car;isAboveTheFold?:boolean};
export default function CarCard({car,isAboveTheFold=false}:Props){
  const title=`${car.brand} ${car.model}, ${car.year}`;
  return <li className={styles.card}>
    <Link href={`/catalog/${car.id}`} className={styles.imageLink} aria-label={`View ${title}`}>
      <div className={styles.imageWrap}><Image src={car.img} alt={title} fill sizes="(max-width:680px) 100vw,(max-width:1050px) 50vw,33vw" priority={isAboveTheFold} className={styles.image}/><span className={styles.imageLabel}>Available for rent</span></div>
    </Link>
    <div className={styles.details}><div className={styles.titleRow}><h2 title={title}>{car.brand} <span>{car.model}</span></h2><p>{formatRentalPrice(car.rentalPrice)}</p></div><p className={styles.year}>{car.year} model</p><div className={styles.meta}><span>{formatLocation(car.location.city,car.location.country)}</span><span>{formatCarType(car.type)}</span><span>{formatMileage(car.mileage)} km</span></div></div>
    <Link href={`/catalog/${car.id}`} className={styles.button}>View details</Link>
  </li>;
}
