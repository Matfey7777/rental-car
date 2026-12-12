'use client';

import { useState } from 'react';
import { keepPreviousData, useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import CarList from '@/components/CarList/CarList';
import Filters from '@/components/Filters/Filters';
import Loader from '@/components/Loader/Loader';
import NoCarsFound from '@/components/NoCarsFound/NoCarsFound';
import { getCars } from '@/lib/api';
import type { CarFilters } from '@/types/car';
import css from './CatalogClient.module.css';

const EMPTY_FILTERS: CarFilters = {};

// drop empty fields so that equal filters always give the same query key
function normalizeFilters(filters: CarFilters): CarFilters {
  return Object.fromEntries(Object.entries(filters).filter(([, value]) => value)) as CarFilters;
}

export default function CatalogClient() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<CarFilters>(EMPTY_FILTERS);
  // changing the key re-creates the Filters form, so its fields are cleared too
  const [filtersFormKey, setFiltersFormKey] = useState(0);

  const { data, isPending, isFetching, isError, hasNextPage, fetchNextPage } = useInfiniteQuery({
    // new filters = new key, so pagination starts again from page 1
    queryKey: ['cars', filters],
    queryFn: ({ pageParam }) => getCars({ page: pageParam, ...filters }),
    initialPageParam: 1,
    getNextPageParam: lastPage =>
      Number(lastPage.page) < lastPage.totalPages ? Number(lastPage.page) + 1 : undefined,
    // keep showing the old cards (under the loader) while new ones are loading
    placeholderData: keepPreviousData,
  });

  const cars = data?.pages.flatMap(page => page.cars) ?? [];

  const applyFilters = (newFilters: CarFilters) => {
    const normalized = normalizeFilters(newFilters);
    // forget pages loaded earlier for these filters, so every search starts from page 1
    queryClient.removeQueries({ queryKey: ['cars', normalized], exact: true });
    setFilters(normalized);
  };

  const handleReset = () => {
    applyFilters(EMPTY_FILTERS);
    setFiltersFormKey(prev => prev + 1);
  };

  return (
    <>
      <Filters
        key={filtersFormKey}
        initialFilters={filters}
        onSearch={applyFilters}
        onReset={handleReset}
      />

      <div className={css.results}>
        {isError && (
          <p className={css.error}>
            Something went wrong while loading cars. Please try again later.
          </p>
        )}

        {!isPending && !isError && cars.length === 0 && <NoCarsFound onReset={handleReset} />}

        {cars.length > 0 && <CarList cars={cars} />}

        {hasNextPage && (
          <button
            type="button"
            className={css.loadMore}
            onClick={() => fetchNextPage()}
            disabled={isFetching}
          >
            Load more
          </button>
        )}

        {isFetching && <Loader />}
      </div>
    </>
  );
}
