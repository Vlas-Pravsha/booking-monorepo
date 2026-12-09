import type {
  ReservationSlot,
  ReservationSlotsResponse,
} from "@booking/contracts/public";
import { getDay, isAfter, isBefore } from "date-fns";

import { ApiError } from "../../core/errors/api-error";
import type {
  OverlappingBookingRecord,
  PublicBookingRestaurantRecord,
} from "./queries";
import { addMinutes, buildReservationDateTime } from "./utils";

export const SLOT_STEP_MINUTES = 30;
const TIME_PARTS_REGEX = /^(?<hours>[01]\d|2[0-3]):(?<minutes>[0-5]\d)$/u;
const MINUTES_PER_HOUR = 60;
const MIN_BOOKING_DURATION_MINUTES = 15;

export interface ResolvedOpenDaySchedule {
  closeMinutes: number;
  closeTime: string;
  isOpen: true;
  openMinutes: number;
  openTime: string;
}

export type ResolvedDaySchedule = { isOpen: false } | ResolvedOpenDaySchedule;

type ScheduleRestaurant = Pick<
  PublicBookingRestaurantRecord,
  "averageDuration" | "closingTime" | "openingTime" | "workSchedules"
>;

export const parseTimeToMinutes = (time: string): number | null => {
  const match = TIME_PARTS_REGEX.exec(time.trim());
  const hoursGroup = match?.groups?.hours;
  const minutesGroup = match?.groups?.minutes;

  if (!(hoursGroup && minutesGroup)) {
    return null;
  }

  return Number(hoursGroup) * MINUTES_PER_HOUR + Number(minutesGroup);
};

export const formatMinutesToTime = (totalMinutes: number): string => {
  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  const minutes = totalMinutes % MINUTES_PER_HOUR;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

export const getEffectiveDurationMinutes = (averageDuration: number): number =>
  Math.max(MIN_BOOKING_DURATION_MINUTES, averageDuration);

export const resolveRestaurantDaySchedule = (
  restaurant: Pick<
    PublicBookingRestaurantRecord,
    "closingTime" | "openingTime" | "workSchedules"
  >,
  date: string
): ResolvedDaySchedule => {
  const noonDate = buildReservationDateTime(date, "12:00");
  if (Number.isNaN(noonDate.getTime())) {
    throw ApiError.badRequest("Некоректна дата бронювання");
  }

  const dayOfWeek = getDay(noonDate);
  const daySchedule = restaurant.workSchedules.find(
    (entry) => entry.dayOfWeek === dayOfWeek
  );

  if (daySchedule && !daySchedule.isOpen) {
    return { isOpen: false };
  }

  const openTime = daySchedule?.openTime ?? restaurant.openingTime;
  const closeTime = daySchedule?.closeTime ?? restaurant.closingTime;
  const openMinutes = parseTimeToMinutes(openTime);
  const closeMinutes = parseTimeToMinutes(closeTime);

  if (
    openMinutes === null ||
    closeMinutes === null ||
    closeMinutes <= openMinutes
  ) {
    return { isOpen: false };
  }

  return {
    closeMinutes,
    closeTime,
    isOpen: true,
    openMinutes,
    openTime,
  };
};

export const resolveReservationWindowOrNull = (
  restaurant: ScheduleRestaurant,
  date: string,
  time: string,
  now: Date = new Date()
): { endAt: Date; startAt: Date } | null => {
  const startAt = buildReservationDateTime(date, time);
  if (Number.isNaN(startAt.getTime())) {
    throw ApiError.badRequest("Некоректна дата бронювання");
  }

  if (isBefore(startAt, now)) {
    return null;
  }

  const daySchedule = resolveRestaurantDaySchedule(restaurant, date);
  const startMinutes = parseTimeToMinutes(time);
  const durationMinutes = getEffectiveDurationMinutes(
    restaurant.averageDuration
  );

  if (
    !daySchedule.isOpen ||
    startMinutes === null ||
    startMinutes < daySchedule.openMinutes ||
    startMinutes + durationMinutes > daySchedule.closeMinutes
  ) {
    return null;
  }

  return {
    endAt: addMinutes(startAt, durationMinutes),
    startAt,
  };
};

export const validateReservationWindow = (
  restaurant: ScheduleRestaurant,
  date: string,
  time: string,
  now: Date = new Date()
): { endAt: Date; startAt: Date } => {
  const startAt = buildReservationDateTime(date, time);
  if (Number.isNaN(startAt.getTime())) {
    throw ApiError.badRequest("Некоректна дата або час бронювання");
  }

  if (isBefore(startAt, now)) {
    throw ApiError.badRequest("Неможливо забронювати час у минулому");
  }

  const daySchedule = resolveRestaurantDaySchedule(restaurant, date);
  if (!daySchedule.isOpen) {
    throw ApiError.badRequest("Ресторан зачинений у цей день");
  }

  const startMinutes = parseTimeToMinutes(time);
  const durationMinutes = getEffectiveDurationMinutes(
    restaurant.averageDuration
  );

  if (
    startMinutes === null ||
    startMinutes < daySchedule.openMinutes ||
    startMinutes + durationMinutes > daySchedule.closeMinutes
  ) {
    throw ApiError.badRequest(
      `Обраний час виходить за межі годин роботи ресторану (${daySchedule.openTime}–${daySchedule.closeTime})`
    );
  }

  return {
    endAt: addMinutes(startAt, durationMinutes),
    startAt,
  };
};

const countAvailableTablesForSlot = (
  eligibleTableIds: string[],
  dayBookings: OverlappingBookingRecord[],
  slotStartAt: Date,
  slotEndAt: Date
): number => {
  const occupiedTableIds = new Set(
    dayBookings.flatMap((booking) =>
      booking.tableId &&
      isBefore(booking.startAt, slotEndAt) &&
      isAfter(booking.endAt, slotStartAt)
        ? [booking.tableId]
        : []
    )
  );

  return eligibleTableIds.filter((tableId) => !occupiedTableIds.has(tableId))
    .length;
};

export const generateAvailableTimeSlots = (
  restaurant: PublicBookingRestaurantRecord,
  date: string,
  guests: number,
  dayBookings: OverlappingBookingRecord[],
  now: Date = new Date()
): ReservationSlotsResponse => {
  const daySchedule = resolveRestaurantDaySchedule(restaurant, date);
  if (!daySchedule.isOpen) {
    return { date, isClosed: true, slots: [] };
  }

  const durationMinutes = getEffectiveDurationMinutes(
    restaurant.averageDuration
  );
  const eligibleTableIds = restaurant.tables
    .filter(
      (table) => table.seats >= guests && table.statusOverride !== "maintenance"
    )
    .map((table) => table.id);

  const slots: ReservationSlot[] = [];

  for (
    let slotMinutes = daySchedule.openMinutes;
    slotMinutes + durationMinutes <= daySchedule.closeMinutes;
    slotMinutes += SLOT_STEP_MINUTES
  ) {
    const time = formatMinutesToTime(slotMinutes);
    const slotStartAt = buildReservationDateTime(date, time);
    const slotEndAt = addMinutes(slotStartAt, durationMinutes);
    const isPastOrNoTables =
      isBefore(slotStartAt, now) || eligibleTableIds.length === 0;

    const tablesCount = isPastOrNoTables
      ? 0
      : countAvailableTablesForSlot(
          eligibleTableIds,
          dayBookings,
          slotStartAt,
          slotEndAt
        );

    slots.push({
      available: tablesCount > 0,
      tablesCount,
      time,
    });
  }

  return { date, isClosed: false, slots };
};
