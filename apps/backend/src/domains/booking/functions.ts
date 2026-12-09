import type {
  ReservationAvailabilityQuery,
  ReservationCreateInput,
  ReservationSlotsQuery,
} from "../../contracts/zod/public";
import { ApiError } from "../../core/errors/api-error";
import type { AppPrismaClient } from "../../core/types";
import { normalizeDomain } from "../restaurant/utils";
import {
  findOverlappingBookingsByRestaurant,
  findRestaurantForPublicBooking,
} from "./read";
import {
  generateAvailableTimeSlots,
  resolveReservationWindowOrNull,
  validateReservationWindow,
} from "./schedule";
import { buildReservationDayRange } from "./utils";
import { createPublicBookingRecord } from "./write";

const requirePublicBookingRestaurant = async (
  prisma: AppPrismaClient,
  domain: string
) => {
  const restaurant = await findRestaurantForPublicBooking(
    prisma,
    normalizeDomain(domain)
  );

  if (!restaurant) {
    throw ApiError.notFound("Ресторан не знайдено");
  }

  return restaurant;
};

export const getPublicReservationSlots = async (
  prisma: AppPrismaClient,
  domain: string,
  input: ReservationSlotsQuery
) => {
  const restaurant = await requirePublicBookingRestaurant(prisma, domain);
  const { dayEnd, dayStart } = buildReservationDayRange(input.date);

  if (Number.isNaN(dayStart.getTime())) {
    throw ApiError.badRequest("Некоректна дата бронювання");
  }

  const dayBookings = await findOverlappingBookingsByRestaurant(
    prisma,
    restaurant.id,
    dayStart,
    dayEnd
  );

  return generateAvailableTimeSlots(
    restaurant,
    input.date,
    input.guests,
    dayBookings
  );
};

export const getPublicReservationAvailability = async (
  prisma: AppPrismaClient,
  domain: string,
  input: ReservationAvailabilityQuery
) => {
  const restaurant = await requirePublicBookingRestaurant(prisma, domain);
  const window = resolveReservationWindowOrNull(
    restaurant,
    input.date,
    input.time
  );

  if (!window) {
    return { tables: [] };
  }

  const overlappingBookings = await findOverlappingBookingsByRestaurant(
    prisma,
    restaurant.id,
    window.startAt,
    window.endAt
  );
  const unavailableTableIds = new Set(
    overlappingBookings.flatMap((booking) =>
      booking.tableId ? [booking.tableId] : []
    )
  );

  return {
    tables: restaurant.tables
      .filter(
        (table) =>
          table.seats >= input.guests &&
          table.statusOverride !== "maintenance" &&
          !unavailableTableIds.has(table.id)
      )
      .map(({ id, name, seats }) => ({ id, name, seats })),
  };
};

export const createPublicReservation = async (
  prisma: AppPrismaClient,
  domain: string,
  input: ReservationCreateInput
) => {
  const restaurant = await requirePublicBookingRestaurant(prisma, domain);
  const { endAt, startAt } = validateReservationWindow(
    restaurant,
    input.date,
    input.time
  );

  const booking = await createPublicBookingRecord(prisma, {
    endAt,
    input,
    restaurantId: restaurant.id,
    startAt,
  });

  return {
    bookingId: booking.id,
    success: true as const,
  };
};
