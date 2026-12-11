"use client";

import { useQuery } from "@tanstack/react-query";
import { getCarById } from "@/lib/api";

export function useCarById(carId: string) {
  return useQuery({
    queryKey: ["car", carId],
    queryFn: () => getCarById(carId),
    enabled: Boolean(carId),
  });
}
