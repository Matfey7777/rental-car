import type { ReactNode } from 'react';
import { BsCalendar2Week, BsCarFront, BsCheckCircle, BsFuelPump, BsGear } from 'react-icons/bs';
import { FiMapPin } from 'react-icons/fi';
import { PiRoadHorizon } from 'react-icons/pi';
import { formatType } from '@/lib/format';
import type { Car } from '@/types/car';
import css from './CarDetails.module.css';

interface CarDetailsProps {
  car: Car;
}

interface InfoItem {
  icon: ReactNode;
  text: string;
}

function InfoList({ items }: { items: InfoItem[] }) {
  return (
    <ul className={css.list}>
      {items.map(({ icon, text }) => (
        <li key={text} className={css.item}>
          {icon}
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CarDetails({ car }: CarDetailsProps) {
  const checkIcon = <BsCheckCircle className={css.icon} aria-hidden />;

  const conditions = car.rentalConditions.map(text => ({ icon: checkIcon, text }));
  const features = car.features.map(text => ({ icon: checkIcon, text }));
  const specifications: InfoItem[] = [
    { icon: <BsCalendar2Week className={css.icon} aria-hidden />, text: `Year: ${car.year}` },
    {
      icon: <BsCarFront className={css.icon} aria-hidden />,
      text: `Type: ${formatType(car.type)}`,
    },
    {
      icon: <BsFuelPump className={css.icon} aria-hidden />,
      text: `Fuel Consumption: ${car.fuelConsumption}`,
    },
    { icon: <BsGear className={css.icon} aria-hidden />, text: `Engine: ${car.engine}` },
    {
      icon: <PiRoadHorizon className={css.icon} aria-hidden />,
      text: `Mileage: ${car.mileage} km`,
    },
  ];

  return (
    <section className={css.card}>
      <div className={css.header}>
        <div className={css.titleRow}>
          <h1 className={css.title}>
            {car.brand} {car.model}, {car.year}
          </h1>
          <p className={css.article}>Article: {car.stockNumber ?? '—'}</p>
        </div>

        <p className={css.location}>
          <FiMapPin className={css.icon} aria-hidden />
          {car.location.city}, {car.location.country}
        </p>

        <p className={css.price}>${car.rentalPrice}</p>
      </div>

      <p className={css.description}>{car.description}</p>

      <div className={css.info}>
        <div className={css.section}>
          <h2 className={css.sectionTitle}>Rental Conditions:</h2>
          <InfoList items={conditions} />
        </div>

        <div className={css.section}>
          <h2 className={css.sectionTitle}>Car Specifications:</h2>
          <InfoList items={specifications} />
        </div>

        <div className={css.section}>
          <h2 className={css.sectionTitle}>Features</h2>
          <InfoList items={features} />
        </div>
      </div>
    </section>
  );
}
