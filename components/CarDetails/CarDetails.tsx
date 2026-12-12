import Image from "next/image";
import Link from "next/link";
import BookingForm from "@/components/BookingForm/BookingForm";
import CarInfo from "@/components/CarInfo/CarInfo";
import type { Car } from "@/lib/api";
import styles from "./CarDetails.module.css";
export default function CarDetails({car}:{car:Car}){
  return <div className={styles.page}>
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/catalog">Catalog</Link><span aria-hidden="true">/</span><span>{car.brand} {car.model}</span></nav>
    <div className={styles.layout}><div className={styles.left}>
      <div className={styles.photo}><Image src={car.img} alt={`${car.brand} ${car.model}, ${car.year}`} fill priority sizes="(max-width:850px) 100vw,50vw"/></div>
      <BookingForm carId={car.id}/>
    </div><CarInfo car={car}/></div>
  </div>;
}
