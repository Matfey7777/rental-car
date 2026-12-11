"use client";

import { useMutation } from "@tanstack/react-query";
import { createBookingRequest, type BookingRequestBody } from "@/lib/api";

export function useBooking(carId: string) {
  return useMutation({
    mutationFn: (body: BookingRequestBody) => createBookingRequest(carId, body),
  });
}
