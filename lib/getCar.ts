import { cache } from 'react';
import { isAxiosError } from 'axios';
import { getCarById } from '@/lib/api';
import type { Car } from '@/types/car';

/**
 * Loads one car for the details page.
 * `cache` makes generateMetadata and the page share one request.
 * Returns null if the car does not exist.
 */
export const getCar = cache(async (id: string): Promise<Car | null> => {
  try {
    return await getCarById(id);
  } catch (error) {
    if (isAxiosError(error) && (error.response?.status === 404 || error.response?.status === 400)) {
      return null;
    }
    throw error;
  }
});
