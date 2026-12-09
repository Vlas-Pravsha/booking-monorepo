"use client";

import { SlidersHorizontal } from "lucide-react";
import Link from "next/link";

import { cn } from "@/shared/lib/utils";
import {
  AdminInlineEmptyState,
  AdminPageLoadingState,
  AdminRefreshButton,
  MissingRestaurantState,
  SampleDataNotice,
} from "@/shared/ui/admin";
import { Button } from "@/shared/ui/button";
import { CardContent, CardHeader } from "@/shared/ui/card";
import { DashboardShell, PageHeader } from "@/shared/ui/layout";
import { SurfaceCard } from "@/shared/ui/surface-card";

import type { TableStatusFilter } from "../model/types";
import { useTablesPage } from "../model/use-tables-page";
import { TableGridItem } from "./components/table-grid-item";
import { TableListItem } from "./components/table-list-item";
import { TableViewModeToggle } from "./components/table-view-mode-toggle";
import { TablesStats } from "./components/tables-stats";

const TABLE_STATUS_FILTERS: readonly {
  label: string;
  value: TableStatusFilter;
}[] = [
  { label: "Усі", value: "all" },
  { label: "Вільні", value: "available" },
  { label: "Зайняті", value: "occupied" },
  { label: "Зарезервовані", value: "reserved" },
  { label: "Закриті", value: "maintenance" },
];

export function AdminTablesPage() {
  const pageData = useTablesPage();

  if (pageData.isLoading) {
    return (
      <DashboardShell>
        <AdminPageLoadingState message="Завантажуємо план залу..." />
      </DashboardShell>
    );
  }

  if (!pageData.restaurant) {
    return (
      <DashboardShell>
        <MissingRestaurantState />
      </DashboardShell>
    );
  }

  const renderTablesContent = () => {
    if (pageData.filteredTables.length === 0) {
      return (
        <AdminInlineEmptyState
          message="Столів із таким статусом немає"
          description="Спробуйте обрати інший фільтр або додайте нові столи в налаштуваннях."
          action={
            pageData.statusFilter === "all" ? undefined : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={() => pageData.setStatusFilter("all")}
              >
                Показати всі столи
              </Button>
            )
          }
        />
      );
    }

    if (pageData.viewMode === "grid") {
      return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {pageData.filteredTables.map((table) => (
            <TableGridItem key={table.id} table={table} />
          ))}
        </div>
      );
    }

    return (
      <div className="space-y-2.5">
        {pageData.filteredTables.map((table) => (
          <TableListItem key={table.id} table={table} />
        ))}
      </div>
    );
  };

  return (
    <DashboardShell>
      <PageHeader
        title="Зал і столи"
        subtitle="Слідкуйте за вільними місцями та за потреби тимчасово закривайте окремі столики."
        action={
          <>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="h-10 gap-2 rounded-xl px-3.5"
            >
              <Link href="/admin/settings?tab=operations">
                <SlidersHorizontal className="h-4 w-4" />
                <span>Редагувати столи</span>
              </Link>
            </Button>
            <AdminRefreshButton
              onClick={() => pageData.refreshTables()}
              disabled={pageData.isRefreshing}
            />
          </>
        }
      />

      {pageData.tablesQuery.data?.hasSampleData ? <SampleDataNotice /> : null}

      <TablesStats stats={pageData.stats} />

      <SurfaceCard>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Фільтр столів за статусом"
              className="flex flex-wrap gap-1.5"
            >
              {TABLE_STATUS_FILTERS.map((option) => {
                const isActive = pageData.statusFilter === option.value;
                const count = pageData.countsByStatus[option.value];

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => pageData.setStatusFilter(option.value)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-2xs"
                        : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span>{option.label}</span>
                    <span
                      className={cn(
                        "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[0.7rem] font-semibold tabular-nums",
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-background/80 text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <TableViewModeToggle
              viewMode={pageData.viewMode}
              onSetGrid={() => pageData.setViewMode("grid")}
              onSetList={() => pageData.setViewMode("list")}
            />
          </div>
        </CardHeader>

        <CardContent>{renderTablesContent()}</CardContent>
      </SurfaceCard>
    </DashboardShell>
  );
}
