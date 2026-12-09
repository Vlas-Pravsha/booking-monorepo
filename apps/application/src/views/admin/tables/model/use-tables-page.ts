"use client";

import * as React from "react";

import { useTablesQuery } from "@/entities/table";
import { useAuthAccessToken } from "@/features/auth/session";

import { getTableStats } from "../lib/get-table-stats";
import type { TableStatusFilter, ViewMode } from "./types";

const EMPTY_TABLES: never[] = [];

export function useTablesPage() {
  const accessToken = useAuthAccessToken();
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid");
  const [statusFilter, setStatusFilter] =
    React.useState<TableStatusFilter>("all");
  const tablesQuery = useTablesQuery(accessToken);
  const tables = tablesQuery.data?.tables ?? EMPTY_TABLES;
  const restaurant = tablesQuery.data?.restaurant ?? null;
  const stats = React.useMemo(() => getTableStats(tables), [tables]);

  const filteredTables = React.useMemo(() => {
    if (statusFilter === "all") {
      return tables;
    }

    return tables.filter((table) => table.status === statusFilter);
  }, [statusFilter, tables]);

  const countsByStatus = React.useMemo<Record<TableStatusFilter, number>>(
    () => ({
      all: stats.total,
      available: stats.available,
      maintenance: stats.maintenance,
      occupied: stats.occupied,
      reserved: stats.reserved,
    }),
    [stats]
  );

  const refreshTables = React.useCallback(async () => {
    await tablesQuery.refetch();
  }, [tablesQuery]);

  return {
    countsByStatus,
    filteredTables,
    isLoading: tablesQuery.isLoading,
    isRefreshing: tablesQuery.isFetching,
    refreshTables,
    restaurant,
    setStatusFilter,
    setViewMode,
    stats,
    statusFilter,
    tables,
    tablesQuery,
    viewMode,
  };
}
