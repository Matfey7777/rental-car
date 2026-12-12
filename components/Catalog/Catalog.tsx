"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCarsFilters, type CarsFilters, type CarsParams } from "@/lib/api";
import { useCars } from "@/hooks/useCars";
import CatalogFilters from "@/components/CatalogFilters/CatalogFilters";
import CarCard from "@/components/CarCard/CarCard";
import Loader from "@/components/Loader/Loader";
import NoCars from "@/components/NoCars/NoCars";
import styles from "./Catalog.module.css";

type ActiveFilters = Omit<CarsParams, "page" | "perPage">;

export default function Catalog() {
  const [filters, setFilters] = useState<ActiveFilters>({});
  const [formKey, setFormKey] = useState(0);
  const filterQuery = useQuery<CarsFilters>({
    queryKey: ["car-filters"],
    queryFn: getCarsFilters,
    staleTime: Infinity,
  });
  const carsQuery = useCars(filters);
  const cars = useMemo(
    () => carsQuery.data?.pages.flatMap((page) => page.cars) ?? [],
    [carsQuery.data],
  );

  const resetFilters = () => {
    setFilters({});
    setFormKey((key) => key + 1);
  };

  return (
    <main className={styles.catalog}>
      {filterQuery.isPending && <p className={styles.status}>Loading filters...</p>}
      {filterQuery.isError && (
        <p className={styles.error} role="alert">
          Filters could not be loaded. Refresh the page and try again.
        </p>
      )}
      {filterQuery.data && (
        <CatalogFilters
          key={formKey}
          options={filterQuery.data}
          onApply={setFilters}
          onReset={resetFilters}
        />
      )}

      <section className={styles.results} aria-label="Available cars">
        {cars.length > 0 && (
          <ul className={styles.grid} aria-busy={carsQuery.isFetching}>
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </ul>
        )}

        {!carsQuery.isPending && !carsQuery.isError && cars.length === 0 && (
          <NoCars onReset={resetFilters} />
        )}

        {carsQuery.isError && (
          <p className={styles.error} role="alert">
            Cars could not be loaded. Please try again.
          </p>
        )}

        {carsQuery.hasNextPage && (
          <div className={styles.more}>
            <button
              type="button"
              onClick={() => carsQuery.fetchNextPage()}
              disabled={carsQuery.isFetchingNextPage}
            >
              {carsQuery.isFetchingNextPage ? "Loading..." : "Load more"}
            </button>
          </div>
        )}
      </section>

      {carsQuery.isPending && <Loader />}
    </main>
  );
}
