"use client";

import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { getCars, type CarsParams } from "@/lib/api";

export function useCars(filters: Omit<CarsParams, "page" | "perPage">) {
  return useInfiniteQuery({
    queryKey: ["cars", filters],
    queryFn: ({ pageParam }) =>
      getCars({ ...filters, page: pageParam, perPage: 12 }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    placeholderData: keepPreviousData,
  });
}
