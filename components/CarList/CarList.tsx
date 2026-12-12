import CarCard from '@/components/CarCard/CarCard';
import type { Car } from '@/types/car';
import css from './CarList.module.css';

interface CarListProps {
  cars: Car[];
}

// first row of cards is visible right away, so its images load eagerly
const CARDS_IN_FIRST_ROW = 4;

export default function CarList({ cars }: CarListProps) {
  return (
    <ul className={css.list}>
      {cars.map((car, index) => (
        <li key={car.id}>
          <CarCard car={car} isAboveTheFold={index < CARDS_IN_FIRST_ROW} />
        </li>
      ))}
    </ul>
  );
}
