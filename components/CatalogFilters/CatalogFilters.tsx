"use client";

import { useState, type FormEvent } from "react";
import type { CarsFilters, CarsParams } from "@/lib/api";
import Select from "@/components/Select/Select";
import styles from "./CatalogFilters.module.css";

type ActiveFilters = Omit<CarsParams, "page" | "perPage">;

type Props = {
  options: CarsFilters;
  onApply: (filters: ActiveFilters) => void;
  onReset: () => void;
};

export default function CatalogFilters({ options, onApply, onReset }: Props) {
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");
  const [error, setError] = useState("");

  const priceOptions: string[] = [];
  const firstPrice = Math.ceil(options.price.min / 10) * 10;
  for (let value = firstPrice; value <= options.price.max; value += 10) {
    priceOptions.push(String(value));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (minMileage && maxMileage && Number(minMileage) > Number(maxMileage)) {
      setError("Minimum mileage cannot be greater than maximum mileage.");
      return;
    }

    setError("");
    onApply({
      ...(brand ? { brand } : {}),
      ...(price ? { price: Number(price) } : {}),
      ...(minMileage ? { minMileage: Number(minMileage) } : {}),
      ...(maxMileage ? { maxMileage: Number(maxMileage) } : {}),
    });
  }

  function handleReset() {
    setBrand("");
    setPrice("");
    setMinMileage("");
    setMaxMileage("");
    setError("");
    onReset();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.controls}>
        <Select
          label="Car brand"
          placeholder="Choose a brand"
          options={options.brands}
          value={brand}
          onChange={setBrand}
        />
        <Select
          label="Price/ 1 hour"
          placeholder="Choose a price"
          options={priceOptions}
          value={price}
          onChange={setPrice}
          formatOption={(value) => `To $${value}`}
        />

        <fieldset className={styles.mileage}>
          <legend>Car mileage / km</legend>
          <div className={styles.mileageInputs}>
            <input
              type="text"
              inputMode="numeric"
              name="minMileage"
              placeholder="From"
              aria-label="Mileage from, km"
              value={minMileage}
              onChange={(event) => setMinMileage(event.target.value.replace(/\\D/g, ""))}
            />
            <input
              type="text"
              inputMode="numeric"
              name="maxMileage"
              placeholder="To"
              aria-label="Mileage to, km"
              value={maxMileage}
              onChange={(event) => setMaxMileage(event.target.value.replace(/\\D/g, ""))}
            />
          </div>
        </fieldset>

        <div className={styles.actions}>
          <button type="submit" className={styles.search}>Search</button>
          <button type="button" className={styles.clear} onClick={handleReset}>Clear filters</button>
        </div>
      </div>

      {error && <p className={styles.error} role="alert">{error}</p>}
    </form>
  );
}
