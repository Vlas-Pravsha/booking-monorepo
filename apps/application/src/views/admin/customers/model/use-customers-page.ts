"use client";

import * as React from "react";

import { useCustomersQuery } from "@/entities/customer";
import { useAuthAccessToken } from "@/features/auth/session";

import {
  filterCustomers,
  getAllCustomerTags,
  getCustomerStats,
} from "../lib/selectors";

const EMPTY_CUSTOMERS: never[] = [];

export function useCustomersPage() {
  const accessToken = useAuthAccessToken();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [tagFilter, setTagFilter] = React.useState("all");
  const [vipOnly, setVipOnly] = React.useState(false);

  const customersQuery = useCustomersQuery(accessToken);
  const customers = customersQuery.data?.customers ?? EMPTY_CUSTOMERS;
  const restaurant = customersQuery.data?.restaurant ?? null;

  const allTags = React.useMemo(
    () => getAllCustomerTags(customers),
    [customers]
  );
  const filteredCustomers = React.useMemo(
    () => filterCustomers(customers, searchQuery, tagFilter, vipOnly),
    [customers, searchQuery, tagFilter, vipOnly]
  );
  const stats = React.useMemo(() => getCustomerStats(customers), [customers]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || tagFilter !== "all" || vipOnly;

  const resetFilters = React.useCallback(() => {
    setSearchQuery("");
    setTagFilter("all");
    setVipOnly(false);
  }, []);

  const refreshCustomers = React.useCallback(() => {
    customersQuery.refetch();
  }, [customersQuery]);

  return {
    allTags,
    customers,
    customersQuery,
    filteredCustomers,
    hasActiveFilters,
    isLoading: customersQuery.isLoading,
    isRefreshing: customersQuery.isFetching,
    refreshCustomers,
    resetFilters,
    restaurant,
    searchQuery,
    setSearchQuery,
    setTagFilter,
    setVipOnly,
    stats,
    tagFilter,
    vipOnly,
  };
}
