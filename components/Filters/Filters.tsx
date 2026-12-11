"use client";

import { useEffect, useState } from "react";
import type { CarsFilters, CarsParams } from "@/lib/api";
import styles from "./Filters.module.css";

type Props = {
  options: CarsFilters;
  onApply: (filters: Omit<CarsParams, "page" | "perPage">) => void;
};

const priceOptions = [30, 40, 50, 60, 70, 80];

export default function Filters({ options, onApply }: Props) {
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");

  useEffect(() => {
    onApply({
      ...(brand ? { brand } : {}),
      ...(price ? { price: Number(price) } : {}),
      ...(minMileage ? { minMileage: Number(minMileage) } : {}),
      ...(maxMileage ? { maxMileage: Number(maxMileage) } : {}),
    });
  }, [brand, price, minMileage, maxMileage, onApply]);

  const clear = () => {
    setBrand("");
    setPrice("");
    setMinMileage("");
    setMaxMileage("");
  };

  return (
    <section className={styles.filters} aria-label="Car filters">
      <label className={styles.field}>
        <span>Car brand</span>
        <select value={brand} onChange={(event) => setBrand(event.target.value)}>
          <option value="">Choose a brand</option>
          {options.brands.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label className={styles.field}>
        <span>Price / 1 hour</span>
        <select value={price} onChange={(event) => setPrice(event.target.value)}>
          <option value="">Choose a price</option>
          {priceOptions.map((item) => <option key={item} value={item}>To ${item}</option>)}
        </select>
      </label>
      <fieldset className={styles.mileage}>
        <legend>Car mileage / km</legend>
        <label>
          <span className={styles.visuallyHidden}>Minimum mileage</span>
          <input
            type="number"
            min="0"
            placeholder="From"
            value={minMileage}
            onChange={(event) => setMinMileage(event.target.value)}
          />
        </label>
        <label>
          <span className={styles.visuallyHidden}>Maximum mileage</span>
          <input
            type="number"
            min="0"
            placeholder="To"
            value={maxMileage}
            onChange={(event) => setMaxMileage(event.target.value)}
          />
        </label>
      </fieldset>
      <button type="button" className={styles.clear} onClick={clear}>Clear filters</button>
    </section>
  );
}
