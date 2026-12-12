import axios from 'axios';
import type {
  BookingRequest,
  BookingResponse,
  Car,
  CarFilters,
  CarsResponse,
  FilterOptions,
} from '@/types/car';

// the backend allows at most 12 cars per page
const CARS_PER_PAGE = 12;

const api = axios.create({
  baseURL: 'https://car-rental-api.goit.study',
});

interface GetCarsParams extends CarFilters {
  page: number;
}

export async function getCars({ page, ...filters }: GetCarsParams): Promise<CarsResponse> {
  // send only filters that are actually set
  const activeFilters = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== undefined && value !== ''),
  );

  const { data } = await api.get<CarsResponse>('/cars', {
    params: { page, perPage: CARS_PER_PAGE, ...activeFilters },
  });

  return data;
}

export async function getCarById(id: string): Promise<Car> {
  const { data } = await api.get<Car>(`/cars/${id}`);
  return data;
}

export async function getFilterOptions(): Promise<FilterOptions> {
  const { data } = await api.get<FilterOptions>('/cars/filters');
  return data;
}

export async function createBookingRequest(
  carId: string,
  body: BookingRequest,
): Promise<BookingResponse> {
  const { data } = await api.post<BookingResponse>(`/cars/${carId}/booking-requests`, body);
  return data;
}
