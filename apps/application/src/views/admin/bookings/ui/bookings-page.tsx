"use client";

import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Search,
  Utensils,
  X,
} from "lucide-react";

import { surfaceClassNames } from "@/shared/config";
import { cn } from "@/shared/lib/utils";
import {
  AdminInlineEmptyState,
  AdminPageLoadingState,
  AdminRefreshButton,
  AdminTableEmptyState,
  MissingRestaurantState,
  SampleDataNotice,
} from "@/shared/ui/admin";
import { Button } from "@/shared/ui/button";
import { CardContent, CardHeader } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { DashboardShell, PageHeader } from "@/shared/ui/layout";
import type { SummaryStatItem } from "@/shared/ui/stats";
import { SummaryStatsGrid } from "@/shared/ui/stats";
import { SurfaceCard } from "@/shared/ui/surface-card";

import { useBookingsPage } from "../model/use-bookings-page";
import { BookingMobileCard } from "./components/booking-mobile-card";
import { BookingStatusFilter } from "./components/booking-status-filter";
import { BookingTableRow } from "./components/booking-table-row";

export function AdminBookingsPage() {
  const pageData = useBookingsPage();

  if (pageData.isLoading) {
    return (
      <DashboardShell>
        <AdminPageLoadingState message="Завантажуємо бронювання..." />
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

  const statItems: readonly SummaryStatItem[] = [
    {
      icon: CalendarDays,
      label: "Усього заявок",
      tone: "primary",
      value: pageData.countsByStatus.all,
    },
    {
      icon: Clock,
      label: "Очікують відповіді",
      tone: pageData.countsByStatus.pending > 0 ? "warning" : "neutral",
      value: pageData.countsByStatus.pending,
    },
    {
      icon: CheckCircle2,
      label: "Підтверджені",
      tone: "success",
      value: pageData.countsByStatus.confirmed,
    },
    {
      icon: Utensils,
      label: "Зараз за столом",
      tone: "info",
      value: pageData.countsByStatus.seated,
    },
  ];

  const resetAction = pageData.hasActiveFilters ? (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="rounded-xl"
      onClick={() => pageData.resetFilters()}
    >
      Скинути фільтри
    </Button>
  ) : undefined;

  return (
    <DashboardShell>
      <PageHeader
        title="Бронювання"
        subtitle="Підтверджуйте нові заявки, відмічайте прихід гостей та керуйте розкладом залу."
        action={
          <AdminRefreshButton
            onClick={() => pageData.refreshBookings()}
            disabled={pageData.isRefreshing}
          />
        }
      />

      {pageData.bookingsQuery.data?.hasSampleData ? <SampleDataNotice /> : null}

      <SummaryStatsGrid items={statItems} />

      <SurfaceCard>
        <CardHeader className="space-y-4 pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <Input
                placeholder="Пошук за іменем, телефоном або столом..."
                value={pageData.searchQuery}
                onChange={(event) =>
                  pageData.setSearchQuery(event.target.value)
                }
                className={cn(surfaceClassNames.mutedInput, "pr-9 pl-9")}
              />
              {pageData.searchQuery ? (
                <button
                  type="button"
                  onClick={() => pageData.setSearchQuery("")}
                  aria-label="Очистити пошук"
                  className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-0.5 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            <p className="text-muted-foreground text-xs">
              Показано{" "}
              <span className="text-foreground font-medium tabular-nums">
                {pageData.filteredBookings.length}
              </span>{" "}
              із{" "}
              <span className="text-foreground font-medium tabular-nums">
                {pageData.bookings.length}
              </span>
            </p>
          </div>

          <BookingStatusFilter
            counts={pageData.countsByStatus}
            value={pageData.statusFilter}
            onChange={(value) => pageData.setStatusFilter(value)}
          />
        </CardHeader>

        <CardContent className="pt-0">
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-border/70 border-b text-left">
                  <th className="text-muted-foreground px-4 py-3 text-xs font-medium">
                    Гість
                  </th>
                  <th className="text-muted-foreground px-4 py-3 text-xs font-medium">
                    Стіл
                  </th>
                  <th className="text-muted-foreground px-4 py-3 text-xs font-medium">
                    Дата та час
                  </th>
                  <th className="text-muted-foreground px-4 py-3 text-xs font-medium">
                    Гостей
                  </th>
                  <th className="text-muted-foreground px-4 py-3 text-xs font-medium">
                    Статус
                  </th>
                  <th className="text-muted-foreground px-4 py-3 text-right text-xs font-medium">
                    Дії
                  </th>
                </tr>
              </thead>
              <tbody>
                {pageData.filteredBookings.length > 0 ? (
                  pageData.filteredBookings.map((booking) => (
                    <BookingTableRow key={booking.id} booking={booking} />
                  ))
                ) : (
                  <AdminTableEmptyState
                    colSpan={6}
                    message="Бронювань не знайдено"
                    description={
                      pageData.hasActiveFilters
                        ? "Спробуйте змінити пошуковий запит або обрати інший статус."
                        : "Нові заявки від гостей з'являться тут автоматично."
                    }
                    action={resetAction}
                  />
                )}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {pageData.filteredBookings.length > 0 ? (
              pageData.filteredBookings.map((booking) => (
                <BookingMobileCard key={booking.id} booking={booking} />
              ))
            ) : (
              <AdminInlineEmptyState
                message="Бронювань не знайдено"
                description={
                  pageData.hasActiveFilters
                    ? "Спробуйте змінити пошуковий запит або обрати інший статус."
                    : "Нові заявки від гостей з'являться тут автоматично."
                }
                action={resetAction}
              />
            )}
          </div>
        </CardContent>
      </SurfaceCard>
    </DashboardShell>
  );
}
