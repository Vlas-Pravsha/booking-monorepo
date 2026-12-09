import { describe, expect, it } from "vitest";

import type { PublicBookingRestaurantRecord } from "../src/domains/booking/queries";
import {
  generateAvailableTimeSlots,
  resolveRestaurantDaySchedule,
  validateReservationWindow,
} from "../src/domains/booking/schedule";
import {
  buildReservationDateTime,
  normalizeCustomerEmail,
  normalizeCustomerPhone,
} from "../src/domains/booking/utils";

const baseRestaurant: PublicBookingRestaurantRecord = {
  averageDuration: 90,
  closingTime: "15:00",
  id: "rest_1",
  openingTime: "12:00",
  tables: [
    { id: "tbl_2", name: "Стіл 1", seats: 2, statusOverride: null },
    { id: "tbl_4", name: "Стіл 2", seats: 4, statusOverride: null },
    {
      id: "tbl_maint",
      name: "Стіл 3",
      seats: 4,
      statusOverride: "maintenance",
    },
  ],
  workSchedules: [],
};

const FIXED_NOW = buildReservationDateTime("2027-05-10", "09:00");

describe("booking schedule and slot generation", () => {
  it("generates 30-minute slots from openingTime/closingTime respecting averageDuration", () => {
    const result = generateAvailableTimeSlots(
      baseRestaurant,
      "2027-05-15",
      2,
      [],
      FIXED_NOW
    );

    expect(result.isClosed).toBe(false);
    expect(result.slots.map((slot) => slot.time)).toEqual([
      "12:00",
      "12:30",
      "13:00",
      "13:30",
    ]);
    expect(result.slots.every((slot) => slot.available)).toBe(true);
    expect(result.slots.every((slot) => slot.tablesCount === 2)).toBe(true);
  });

  it("returns closed day when WorkSchedule marks dayOfWeek closed", () => {
    const saturday = "2027-05-15";
    const restaurantWithClosedSaturday: PublicBookingRestaurantRecord = {
      ...baseRestaurant,
      workSchedules: [
        {
          closeTime: "22:00",
          dayOfWeek: 6,
          isOpen: false,
          openTime: "10:00",
        },
      ],
    };

    const schedule = resolveRestaurantDaySchedule(
      restaurantWithClosedSaturday,
      saturday
    );
    const slots = generateAvailableTimeSlots(
      restaurantWithClosedSaturday,
      saturday,
      2,
      [],
      FIXED_NOW
    );

    expect(schedule.isOpen).toBe(false);
    expect(slots.isClosed).toBe(true);
    expect(slots.slots).toEqual([]);
  });

  it("reduces tablesCount and disables slots covered by overlapping bookings", () => {
    const bookingStart = buildReservationDateTime("2027-05-15", "12:00");
    const bookingEnd = buildReservationDateTime("2027-05-15", "13:30");

    const result = generateAvailableTimeSlots(
      baseRestaurant,
      "2027-05-15",
      4,
      [{ endAt: bookingEnd, startAt: bookingStart, tableId: "tbl_4" }],
      FIXED_NOW
    );

    expect(result.slots).toEqual([
      { available: false, tablesCount: 0, time: "12:00" },
      { available: false, tablesCount: 0, time: "12:30" },
      { available: false, tablesCount: 0, time: "13:00" },
      { available: true, tablesCount: 1, time: "13:30" },
    ]);
  });

  it("rejects bookings outside working hours, on closed days, or in the past", () => {
    expect(() =>
      validateReservationWindow(
        baseRestaurant,
        "2027-05-15",
        "11:30",
        FIXED_NOW
      )
    ).toThrow("виходить за межі годин роботи");

    expect(() =>
      validateReservationWindow(
        baseRestaurant,
        "2027-05-15",
        "14:00",
        FIXED_NOW
      )
    ).toThrow("виходить за межі годин роботи");

    expect(() =>
      validateReservationWindow(
        baseRestaurant,
        "2027-05-09",
        "12:30",
        FIXED_NOW
      )
    ).toThrow("минулому");

    const closedRestaurant: PublicBookingRestaurantRecord = {
      ...baseRestaurant,
      workSchedules: [
        { closeTime: "22:00", dayOfWeek: 6, isOpen: false, openTime: "10:00" },
      ],
    };

    expect(() =>
      validateReservationWindow(
        closedRestaurant,
        "2027-05-15",
        "12:30",
        FIXED_NOW
      )
    ).toThrow("зачинений");
  });
});

describe("customer contact normalization", () => {
  it("normalizes email and phone consistently for deduplication", () => {
    expect(normalizeCustomerEmail("  Guest.Name@Example.COM ")).toBe(
      "guest.name@example.com"
    );
    expect(normalizeCustomerEmail("   ")).toBeNull();
    expect(normalizeCustomerPhone("+38 (067) 123-45-67")).toBe("380671234567");
    expect(normalizeCustomerPhone("123")).toBeNull();
  });
});
