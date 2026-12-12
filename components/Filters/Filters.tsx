'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import Dropdown, { type DropdownOption } from '@/components/Dropdown/Dropdown';
import { getFilterOptions } from '@/lib/api';
import type { CarFilters } from '@/types/car';
import css from './Filters.module.css';

interface FiltersProps {
  initialFilters: CarFilters;
  onSearch: (filters: CarFilters) => void;
  onReset: () => void;
}

const PRICE_STEP = 10;

function getPriceOptions(min: number, max: number): DropdownOption[] {
  const options: DropdownOption[] = [];
  for (let price = min; price <= max; price += PRICE_STEP) {
    options.push({ value: String(price), label: String(price) });
  }
  return options;
}

// keep only digits in mileage inputs
const onlyDigits = (value: string) => value.replace(/\D/g, '');

export default function Filters({ initialFilters, onSearch, onReset }: FiltersProps) {
  const [brand, setBrand] = useState(initialFilters.brand ?? '');
  const [price, setPrice] = useState(initialFilters.price ?? '');
  const [minMileage, setMinMileage] = useState(initialFilters.minMileage ?? '');
  const [maxMileage, setMaxMileage] = useState(initialFilters.maxMileage ?? '');

  const { data: filterOptions } = useQuery({
    queryKey: ['filterOptions'],
    queryFn: getFilterOptions,
    staleTime: Infinity,
  });

  const brandOptions: DropdownOption[] =
    filterOptions?.brands.map(item => ({ value: item, label: item })) ?? [];
  const priceOptions = filterOptions
    ? getPriceOptions(filterOptions.price.min, filterOptions.price.max)
    : [];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    let from = minMileage;
    let to = maxMileage;
    // if the user mixed up "from" and "to", swap them
    if (from && to && Number(from) > Number(to)) {
      [from, to] = [to, from];
      setMinMileage(from);
      setMaxMileage(to);
    }

    onSearch({ brand, price, minMileage: from, maxMileage: to });
  };

  const handleClear = () => {
    setBrand('');
    setPrice('');
    setMinMileage('');
    setMaxMileage('');
    onReset();
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <Dropdown
        label="Car brand"
        placeholder="Choose a brand"
        options={brandOptions}
        value={brand}
        onChange={setBrand}
        className={css.brand}
      />

      <Dropdown
        label="Price/ 1 hour"
        placeholder="Choose a price"
        options={priceOptions}
        value={price}
        onChange={setPrice}
        formatSelected={option => `To $${option.label}`}
        className={css.price}
      />

      <fieldset className={css.mileage}>
        <legend className={css.label}>Car mileage / km</legend>
        <div className={css.mileageInputs}>
          <input
            type="text"
            inputMode="numeric"
            name="minMileage"
            placeholder="From"
            aria-label="Mileage from, km"
            className={`${css.input} ${css.inputFrom}`}
            value={minMileage}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setMinMileage(onlyDigits(event.target.value))
            }
          />
          <input
            type="text"
            inputMode="numeric"
            name="maxMileage"
            placeholder="To"
            aria-label="Mileage to, km"
            className={`${css.input} ${css.inputTo}`}
            value={maxMileage}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setMaxMileage(onlyDigits(event.target.value))
            }
          />
        </div>
      </fieldset>

      <div className={css.actions}>
        <button type="submit" className={css.searchButton}>
          Search
        </button>
        <button type="button" className={css.clearButton} onClick={handleClear}>
          Clear filters
        </button>
      </div>
    </form>
  );
}
