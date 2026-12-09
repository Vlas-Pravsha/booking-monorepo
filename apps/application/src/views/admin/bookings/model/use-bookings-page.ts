"use client";

import { useSearchParams } from "next/navigation";
import * as React from "react";

import { useBookingsQuery } from "@/entities/booking";
import { useAuthAccessToken } from "@/features/auth/session";

import { filterBookings } from "../lib/filter-bookings";
import type { BookingFilterValue } from "./constants";
import { parseBookingFilterValue } from "./constants";

const EMPTY_BOOKINGS: never[] = [];

export function useBookingsPage() {
  const accessToken = useAuthAccessToken();
  const searchParams = useSearchParams();
  const initialStatus = parseBookingFilterValue(searchParams.get("status"));

  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] =
    React.useState<BookingFilterValue>(initialStatus);

  const bookingsQuery = useBookingsQuery(accessToken);
  const bookings = bookingsQuery.data?.bookings ?? EMPTY_BOOKINGS;
  const restaurant = bookingsQuery.data?.restaurant ?? null;

  const filteredBookings = React.useMemo(
    () => filterBookings(bookings, searchQuery, statusFilter),
    [bookings, searchQuery, statusFilter]
  );

  const countsByStatus = React.useMemo(() => {
    const counts: Record<BookingFilterValue, number> = {
      all: bookings.length,
      cancelled: 0,
      completed: 0,
      confirmed: 0,
      pending: 0,
      seated: 0,
    };

    for (const booking of bookings) {
      counts[booking.status] += 1;
    }

    return counts;
  }, [bookings]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || statusFilter !== "all";

  const resetFilters = React.useCallback(() => {
    setSearchQuery("");
    setStatusFilter("all");
  }, []);

  const refreshBookings = React.useCallback(() => {
    bookingsQuery.refetch();
  }, [bookingsQuery]);

  return {
    bookings,
    bookingsQuery,
    countsByStatus,
    filteredBookings,
    hasActiveFilters,
    isLoading: bookingsQuery.isLoading,
    isRefreshing: bookingsQuery.isFetching,
    refreshBookings,
    resetFilters,
    restaurant,
    searchQuery,
    setSearchQuery,
    setStatusFilter,
    statusFilter,
  };
}
