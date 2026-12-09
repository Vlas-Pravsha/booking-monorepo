import { format, isAfter, isBefore, parseISO, set } from "date-fns";
import { uk } from "date-fns/locale";
import { Armchair, CalendarDays, Clock, Star } from "lucide-react";

import type { Booking } from "@/entities/booking";
import type { Customer } from "@/entities/customer";
import type { Table } from "@/entities/table";
import { getLocalDateKey } from "@/shared/lib/formatters";

import type { OccupancySlot, StatCardItem } from "../model/types";

const SLOT_RANGES = [
  { endHour: 14, startHour: 12 },
  { endHour: 16, startHour: 14 },
  { endHour: 18, startHour: 16 },
  { endHour: 20, startHour: 18 },
  { endHour: 22, startHour: 20 },
] as const;

const isTodayBooking = (booking: Booking, todayKey: string) =>
  getLocalDateKey(booking.startAt) === todayKey;

const isOverlappingSlot = (
  booking: Booking,
  slotStart: Date,
  slotEnd: Date
): boolean => {
  const bookingStart = parseISO(booking.startAt);
  const bookingEnd = parseISO(booking.endAt);

  return isBefore(bookingStart, slotEnd) && isAfter(bookingEnd, slotStart);
};

export function getTimeGreeting(date = new Date()): string {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) {
    return "Доброго ранку";
  }

  if (hour >= 12 && hour < 18) {
    return "Добрий день";
  }

  return "Добрий вечір";
}

export function formatTodayLabel(date = new Date()): string {
  const formatted = format(date, "EEEE, d MMMM", { locale: uk });

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export const buildDashboardStatItems = (
  bookings: Booking[],
  customers: Customer[],
  tables: Table[]
): StatCardItem[] => {
  const todayKey = getLocalDateKey(new Date());
  const todayBookings = bookings.filter((booking) =>
    isTodayBooking(booking, todayKey)
  );
  const pendingBookings = bookings.filter(
    ({ status }) => status === "pending"
  ).length;
  const activeTables = tables.filter(
    ({ status }) => status === "occupied" || status === "reserved"
  ).length;
  const availableTables = tables.filter(
    ({ status }) => status === "available"
  ).length;
  const vipCustomers = customers.filter(({ vip }) => vip).length;

  return [
    {
      description:
        todayBookings.length > 0
          ? "Заплановані візити на сьогодні"
          : "Поки без записів на сьогодні",
      href: "/admin/bookings",
      icon: CalendarDays,
      title: "Бронювань сьогодні",
      tone: "primary",
      value: String(todayBookings.length),
    },
    {
      description:
        pendingBookings > 0
          ? "Чекають на ваше підтвердження"
          : "Усі заявки опрацьовано",
      href: "/admin/bookings?status=pending",
      icon: Clock,
      title: "Очікують відповіді",
      tone: pendingBookings > 0 ? "warning" : "success",
      value: String(pendingBookings),
    },
    {
      description:
        availableTables > 0
          ? `Ще ${availableTables} вільних у залі`
          : "Усі столи зараз зайняті",
      href: "/admin/tables",
      icon: Armchair,
      title: "Зайнято столів",
      tone: "info",
      value: `${activeTables} / ${tables.length}`,
    },
    {
      description:
        vipCustomers > 0
          ? `Із ${customers.length} гостей у базі`
          : "Позначайте постійних гостей",
      href: "/admin/customers",
      icon: Star,
      title: "VIP-гості",
      tone: "warning",
      value: String(vipCustomers),
    },
  ];
};

export const buildOccupancySlots = (
  bookings: Booking[],
  tables: Table[]
): OccupancySlot[] => {
  const now = new Date();
  const totalTables = Math.max(1, tables.length);

  return SLOT_RANGES.map(({ endHour, startHour }) => {
    const slotStart = set(now, {
      hours: startHour,
      milliseconds: 0,
      minutes: 0,
      seconds: 0,
    });
    const slotEnd = set(now, {
      hours: endHour,
      milliseconds: 0,
      minutes: 0,
      seconds: 0,
    });

    const matchingBookings = bookings.filter((booking) =>
      isOverlappingSlot(booking, slotStart, slotEnd)
    );
    const uniqueBookedTables = new Set(
      matchingBookings.map(({ tableId }) => tableId).filter(Boolean)
    );
    const fill = Math.min(
      100,
      Math.round((uniqueBookedTables.size / totalTables) * 100)
    );

    return {
      bookings: matchingBookings.length,
      fill,
      time: `${format(slotStart, "HH:mm")} – ${format(slotEnd, "HH:mm")}`,
    };
  });
};

export const buildRecentBookings = (bookings: Booking[]): Booking[] => {
  const todayKey = getLocalDateKey(new Date());
  const todayBookings = bookings.filter((booking) =>
    isTodayBooking(booking, todayKey)
  );

  return (todayBookings.length > 0 ? todayBookings : bookings).slice(0, 5);
};
