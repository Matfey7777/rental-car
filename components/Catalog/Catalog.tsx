"use client";

import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCarsFilters, type CarsFilters, type CarsParams } from "@/lib/api";
import { useCars } from "@/hooks/useCars";
import CatalogFilters from "@/components/CatalogFilters/CatalogFilters";
import CarCard from "@/components/CarCard/CarCard";
import Loader from "@/components/Loader/Loader";
import NoCars from "@/components/NoCars/NoCars";
import styles from "./Catalog.module.css";

type ActiveFilters = Omit<CarsParams, "page" | "perPage">;

function normalizeFilters(filters: ActiveFilters): ActiveFilters {
  return Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== undefined && value !== ""),
  ) as ActiveFilters;
}

export default function Catalog() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<ActiveFilters>({});
  const [filterFormKey, setFilterFormKey] = useState(0);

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

  function applyFilters(next: ActiveFilters) {
    const normalized = normalizeFilters(next);
    queryClient.removeQueries({ queryKey: ["cars", normalized], exact: true });
    setFilters(normalized);
  }

  function resetFilters() {
    applyFilters({});
    setFilterFormKey((key) => key + 1);
  }

  return (
    <main className={styles.catalog}>
      {filterQuery.isPending && <p className={styles.status}>Loading filters...</p>}
      {filterQuery.isError && (
        <p className={styles.error} role="alert">
          Unable to load filter options. Please refresh the page.
        </p>
      )}
      {filterQuery.data && (
        <CatalogFilters
          key={filterFormKey}
          options={filterQuery.data}
          onApply={applyFilters}
          onReset={resetFilters}
        />
      )}

      <section className={styles.results} aria-label="Available cars">
        {cars.length > 0 && (
          <ul className={styles.grid} aria-busy={carsQuery.isFetching}>
            {cars.map((car, index) => (
              <CarCard key={car.id} car={car} isAboveTheFold={index < 4} />
            ))}
          </ul>
        )}

        {!carsQuery.isPending && !carsQuery.isError && cars.length === 0 && (
          <NoCars onReset={resetFilters} />
        )}

        {carsQuery.isError && (
          <p className={styles.error} role="alert">
            Something went wrong while loading cars. Please try again later.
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

        {carsQuery.isFetching && <Loader />}
      </section>
    </main>
  );
}
