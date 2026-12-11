"use client";

import { useCallback, useState } from "react";
import type { CarsFilters, CarsParams } from "@/lib/api";
import { getCarsFilters } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { useCars } from "@/hooks/useCars";
import Filters from "@/components/Filters/Filters";
import CarCard from "@/components/CarCard/CarCard";
import styles from "./page.module.css";

type ActiveFilters = Omit<CarsParams, "page" | "perPage">;

export default function CatalogPage() {
  const [filters, setFilters] = useState<ActiveFilters>({});
  const applyFilters = useCallback((next: ActiveFilters) => setFilters(next), []);

  const filtersQuery = useQuery<CarsFilters>({
    queryKey: ["car-filters"],
    queryFn: getCarsFilters,
    staleTime: 5 * 60 * 1000,
  });

  const carsQuery = useCars(filters);
  const cars = carsQuery.data?.pages.flatMap((page) => page.cars) ?? [];

  return (
    <section className={`container ${styles.catalog}`}>
      <h1 className={styles.heading}>Find your rental car</h1>

      {filtersQuery.isLoading ? (
        <p className={styles.status}>Loading filters...</p>
      ) : filtersQuery.isError ? (
        <p className={styles.error}>Unable to load filters. Please refresh the page.</p>
      ) : (
        <Filters options={filtersQuery.data} onApply={applyFilters} />
      )}

      {carsQuery.isPending ? (
        <p className={styles.status}>Loading cars...</p>
      ) : carsQuery.isError ? (
        <p className={styles.error}>Unable to load cars. Please try again.</p>
      ) : cars.length === 0 ? (
        <div className={styles.empty}>
          <h2>No cars found</h2>
          <p>Try changing your search criteria or clearing the filters.</p>
        </div>
      ) : (
        <>
          <div className={styles.grid}>
            {cars.map((car) => <CarCard key={car.id} car={car} />)}
          </div>
          {carsQuery.hasNextPage && (
            <button
              type="button"
              className={styles.loadMore}
              onClick={() => carsQuery.fetchNextPage()}
              disabled={carsQuery.isFetchingNextPage}
            >
              {carsQuery.isFetchingNextPage ? "Loading..." : "Load more"}
            </button>
          )}
        </>
      )}
    </section>
  );
}
