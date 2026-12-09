import type { Booking } from "@/entities/booking";

export type BookingFilterValue = "all" | Booking["status"];

export const BOOKING_STATUS_OPTIONS: readonly {
  label: string;
  value: BookingFilterValue;
}[] = [
  { label: "Усі", value: "all" },
  { label: "Очікують", value: "pending" },
  { label: "Підтверджені", value: "confirmed" },
  { label: "За столом", value: "seated" },
  { label: "Завершені", value: "completed" },
  { label: "Скасовані", value: "cancelled" },
];

const VALID_FILTERS = new Set<string>(
  BOOKING_STATUS_OPTIONS.map((option) => option.value)
);

export function parseBookingFilterValue(
  value: string | null
): BookingFilterValue {
  if (value && VALID_FILTERS.has(value)) {
    return value as BookingFilterValue;
  }

  return "all";
}
