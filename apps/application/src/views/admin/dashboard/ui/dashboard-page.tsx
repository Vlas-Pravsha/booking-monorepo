"use client";

import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";

import { buildTenantSiteUrl } from "@/shared/lib/tenant";
import {
  AdminInlineEmptyState,
  AdminPageLoadingState,
  AdminRefreshButton,
  MissingRestaurantState,
  SampleDataNotice,
} from "@/shared/ui/admin";
import { Button } from "@/shared/ui/button";
import { CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { DashboardShell, PageHeader } from "@/shared/ui/layout";
import { SurfaceCard } from "@/shared/ui/surface-card";

import { formatTodayLabel, getTimeGreeting } from "../lib/get-dashboard-data";
import { useDashboardPage } from "../model/use-dashboard-page";
import { OccupancySlotItem } from "./components/occupancy-slot-item";
import { PendingBookingsBanner } from "./components/pending-bookings-banner";
import { QuickActionsGrid } from "./components/quick-actions-grid";
import { RecentBookingItem } from "./components/recent-booking-item";
import { StatCard } from "./components/stat-card";

export function AdminDashboardPage() {
  const dashboardPage = useDashboardPage();

  if (dashboardPage.isLoading) {
    return (
      <DashboardShell>
        <AdminPageLoadingState message="Завантажуємо огляд закладу..." />
      </DashboardShell>
    );
  }

  if (!dashboardPage.restaurant) {
    return (
      <DashboardShell>
        <MissingRestaurantState />
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <PageHeader
        eyebrow={formatTodayLabel()}
        title={`${getTimeGreeting()}, ${dashboardPage.restaurant.name}`}
        subtitle="Ось головне на сьогодні: нові заявки, стан залу та найближчі гості."
        action={
          <>
            {dashboardPage.restaurant.domain ? (
              <Button
                variant="outline"
                size="sm"
                asChild
                className="h-10 gap-2 rounded-xl px-3.5"
              >
                <Link
                  href={buildTenantSiteUrl(dashboardPage.restaurant.domain)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Сторінка закладу</span>
                </Link>
              </Button>
            ) : null}
            <AdminRefreshButton
              onClick={() => dashboardPage.refreshDashboard()}
              disabled={dashboardPage.isRefreshing}
            />
          </>
        }
      />

      <PendingBookingsBanner count={dashboardPage.pendingBookings} />

      {dashboardPage.hasSampleData ? <SampleDataNotice /> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardPage.statItems.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <SurfaceCard>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
            <div>
              <CardTitle className="text-lg font-semibold">
                Найближчі бронювання
              </CardTitle>
              <p className="text-muted-foreground mt-0.5 text-sm">
                Підтверджуйте або саджайте гостей в один клік
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="shrink-0 gap-1 rounded-xl text-xs font-medium"
            >
              <Link href="/admin/bookings">
                Усі
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {dashboardPage.recentBookings.length > 0 ? (
              dashboardPage.recentBookings.map((booking) => (
                <RecentBookingItem key={booking.id} booking={booking} />
              ))
            ) : (
              <AdminInlineEmptyState
                message="Поки немає бронювань"
                description="Коли гості забронюють столик на вашому сайті, заявки з'являться тут."
              />
            )}
          </CardContent>
        </SurfaceCard>

        <SurfaceCard>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold">
              Завантаженість сьогодні
            </CardTitle>
            <p className="text-muted-foreground mt-0.5 text-sm">
              Скільки столиків зайнято за годинами
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {dashboardPage.occupancySlots.map((slot) => (
              <OccupancySlotItem key={slot.time} slot={slot} />
            ))}
          </CardContent>
        </SurfaceCard>
      </div>

      <QuickActionsGrid />
    </DashboardShell>
  );
}
