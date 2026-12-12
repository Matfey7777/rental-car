import type { Car } from "@/lib/api";
import styles from "./CarInfo.module.css";

type IconName =
  | "calendar-icon"
  | "car-icon"
  | "fuel-icon"
  | "settings-icon"
  | "road"
  | "check-icon";

function Icon({ name }: { name: IconName }) {
  return (
    <svg className={styles.icon} aria-hidden="true" focusable="false">
      <use href={`/symbol-defs.svg#icon-${name}`} />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg className={styles.locationIcon} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M13 6.67c0 3.2-5 7.33-5 7.33S3 9.87 3 6.67a5 5 0 1 1 10 0Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="8" cy="6.5" r="1.65" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function formatType(type: string) {
  const lower = type.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function formatMileage(mileage: number) {
  return mileage.toLocaleString("en-US");
}

function InfoSection({
  title,
  items,
}: {
  title: string;
  items: { icon: IconName; text: string }[];
}) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <ul>
        {items.map((item, index) => (
          <li key={`${item.text}-${index}`}>
            <Icon name={item.icon} />
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CarInfo({ car }: { car: Car }) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h1>{car.brand} {car.model}, {car.year}</h1>
        <p className={styles.location}>
          <LocationIcon />
          <span>{car.location.city}, {car.location.country}</span>
        </p>
        <strong className={styles.price}>${car.rentalPrice}</strong>
      </header>

      <p className={styles.description}>{car.description}</p>

      <div className={styles.sections}>
        <InfoSection
          title="Rental Conditions:"
          items={car.rentalConditions.map((text) => ({ icon: "check-icon", text }))}
        />

        <InfoSection
          title="Car Specifications:"
          items={[
            { icon: "calendar-icon", text: `Year: ${car.year}` },
            { icon: "car-icon", text: `Type: ${formatType(car.type)}` },
            { icon: "fuel-icon", text: `Fuel Consumption: ${car.fuelConsumption}` },
            { icon: "settings-icon", text: `Engine: ${car.engine}` },
            { icon: "road", text: `Mileage: ${formatMileage(car.mileage)} km` },
          ]}
        />

        <InfoSection
          title="Features"
          items={car.features.map((text) => ({ icon: "check-icon", text }))}
        />
      </div>
    </article>
  );
}
