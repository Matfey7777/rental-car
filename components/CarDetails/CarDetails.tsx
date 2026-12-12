import Image from "next/image";
import BookingForm from "@/components/BookingForm/BookingForm";
import CarInfo from "@/components/CarInfo/CarInfo";
import type { Car } from "@/lib/api";
import styles from "./CarDetails.module.css";

export default function CarDetails({ car }: { car: Car }) {
  return (
    <main className={styles.page}>
      <div className={styles.layout}>
        <div className={styles.left}>
          <div className={styles.photo}>
            <Image
              src={car.img}
              alt={`${car.brand} ${car.model}, ${car.year}`}
              fill
              priority
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>
          <BookingForm carId={car.id} />
        </div>
        <CarInfo car={car} />
      </div>
    </main>
  );
}
