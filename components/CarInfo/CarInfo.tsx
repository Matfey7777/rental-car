import type { Car } from "@/lib/api";
import styles from "./CarInfo.module.css";

type IconName = "calendar-icon" | "car-icon" | "fuel-icon" | "settings-icon" | "road" | "check-icon";

function Icon({ name }: { name: IconName }) {
  return (
    <svg className={styles.icon} aria-hidden="true">
      <use href={`/symbol-defs.svg#icon-${name}`} />
    </svg>
  );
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
        <p>{car.location.city}, {car.location.country}</p>
        <strong>${car.rentalPrice}</strong>
      </header>

      <p className={styles.description}>{car.description}</p>

      <InfoSection
        title="Rental Conditions:"
        items={car.rentalConditions.map((text) => ({ icon: "check-icon", text }))}
      />

      <hr />

      <InfoSection
        title="Car Specifications:"
        items={[
          { icon: "calendar-icon", text: `Year: ${car.year}` },
          { icon: "car-icon", text: `Type: ${car.type}` },
          { icon: "fuel-icon", text: `Fuel Consumption: ${car.fuelConsumption}` },
          { icon: "settings-icon", text: `Engine: ${car.engine}` },
          { icon: "road", text: `Mileage: ${car.mileage.toLocaleString("en-US")} km` },
        ]}
      />

      <hr />

      <InfoSection
        title="Features"
        items={car.features.map((text) => ({ icon: "check-icon", text }))}
      />
    </article>
  );
}
