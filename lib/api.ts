import axios from "axios";

const api = axios.create({
  baseURL: "https://car-rental-api.goit.study",
});

export type Car = {
  id: string;
  year: number;
  brand: string;
  model: string;
  type: string;
  img: string;
  description: string;
  fuelConsumption: string;
  engine: string;
  features: string[];
  rentalPrice: string;
  rentalCompany: string;
  location: {
    country: string;
    city: string;
    address: string;
  };
  rentalConditions: string[];
  mileage: number;
};

export type CarsResponse = {
  cars: Car[];
  totalCars: number;
  page: number;
  totalPages: number;
};

export type CarsParams = {
  brand?: string;
  price?: number;
  minMileage?: number;
  maxMileage?: number;
  page?: number;
  perPage?: number;
};

export type CarsFilters = {
  brands: string[];
  price: {
    min: number;
    max: number;
  };
};

export type BookingRequestBody = {
  name: string;
  email: string;
  comment?: string;
};

export type BookingRequestResponse = {
  message: string;
};

export async function getCars(params: CarsParams = {}) {
  const { data } = await api.get<CarsResponse>("/cars", { params });
  return data;
}

export async function getCarsFilters() {
  const { data } = await api.get<CarsFilters>("/cars/filters");
  return data;
}

export async function getCarById(id: string) {
  const { data } = await api.get<Car>(`/cars/${id}`);
  return data;
}

export async function createBookingRequest(
  carId: string,
  body: BookingRequestBody,
) {
  const { data } = await api.post<BookingRequestResponse>(
    `/cars/${carId}/booking-requests`,
    body,
  );
  return data;
}
