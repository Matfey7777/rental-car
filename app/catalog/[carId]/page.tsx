"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useCarById } from "@/hooks/useCarById";
import BookingForm from "@/components/BookingForm/BookingForm";
import styles from "./page.module.css";

export default function CarDetailsPage() {
  const params = useParams<{ carId: string }>();
  const carId = params.carId;
  const { data: car, isPending, isError } = useCarById(carId);

  if (isPending) {
    return <p className={styles.state}>Loading car details...</p>;
  }

  if (isError || !car) {
    return (
      <section className={styles.state} role="alert">
        <h1>Car not found</h1>
        <p>We could not load this car. Please try again later.</p>
      </section>
    );
  }

  const location = [car.location?.city, car.location?.country]
    .filter(Boolean)
    .join(", ");

  return (
    <section className={`container ${styles.details}`}>
      <div className={styles.leftColumn}>
        <div className={styles.photo}>
          <Image
            src={car.img}
            alt={`${car.brand} ${car.model}`}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
        <BookingForm carId={carId} />
      </div>

      <article className={styles.info}>
        <header className={styles.carHeader}>
          <div>
            <h1>{car.brand} {car.model}, {car.year}</h1>
            <p>{location}</p>
          </div>
          <span className={styles.price}>${car.rentalPrice}</span>
        </header>

        <p className={styles.description}>{car.description}</p>

        <section className={styles.infoSection}>
          <h2>Rental Conditions</h2>
          <ul>
            {car.rentalConditions.map((condition) => (
              <li key={condition}>{condition}</li>
            ))}
          </ul>
        </section>

        <section className={styles.infoSection}>
          <h2>Car Specifications</h2>
          <ul>
            <li>Year: {car.year}</li>
            <li>Type: {car.type}</li>
            <li>Fuel Consumption: {car.fuelConsumption}</li>
            <li>Engine: {car.engine}</li>
            <li>Mileage: {car.mileage.toLocaleString("en-US")} km</li>
          </ul>
        </section>

        <section className={styles.infoSection}>
          <h2>Accessories and functionalities</h2>
          <ul>
            {car.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </section>
      </article>
    </section>
  );
}
