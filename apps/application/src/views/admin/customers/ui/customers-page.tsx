"use client";

import { Search, Star, X } from "lucide-react";

import { surfaceClassNames } from "@/shared/config";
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
import { Input } from "@/shared/ui/input";
import { DashboardShell, PageHeader } from "@/shared/ui/layout";
import { SurfaceCard } from "@/shared/ui/surface-card";

import { useCustomersPage } from "../model/use-customers-page";
import { CustomerRow } from "./components/customer-row";
import { CustomersStats } from "./components/customers-stats";

export function AdminCustomersPage() {
  const pageData = useCustomersPage();

  if (pageData.isLoading) {
    return (
      <DashboardShell>
        <AdminPageLoadingState message="Завантажуємо список гостей..." />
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

  return (
    <DashboardShell>
      <PageHeader
        title="Гості"
        subtitle="Усі відвідувачі вашого закладу, історія візитів та список постійних VIP-гостей."
        action={
          <AdminRefreshButton
            onClick={() => pageData.refreshCustomers()}
            disabled={pageData.isRefreshing}
          />
        }
      />

      {pageData.customersQuery.data?.hasSampleData ? (
        <SampleDataNotice />
      ) : null}

      <CustomersStats stats={pageData.stats} />

      <SurfaceCard>
        <CardHeader className="space-y-4 pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <Input
                placeholder="Пошук за іменем, телефоном або поштою..."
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
                {pageData.filteredCustomers.length}
              </span>{" "}
              із{" "}
              <span className="text-foreground font-medium tabular-nums">
                {pageData.customers.length}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                pageData.setVipOnly(false);
                pageData.setTagFilter("all");
              }}
              className={cn(
                "rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                !pageData.vipOnly && pageData.tagFilter === "all"
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              Усі гості
            </button>

            <button
              type="button"
              onClick={() => pageData.setVipOnly((current) => !current)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                pageData.vipOnly
                  ? "bg-warning/20 text-warning"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Star
                className={cn(
                  "h-3.5 w-3.5",
                  pageData.vipOnly && "fill-current"
                )}
              />
              <span>Тільки VIP</span>
            </button>

            {pageData.allTags.map((tag) => {
              const isSelected = pageData.tagFilter === tag;

              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() =>
                    pageData.setTagFilter(isSelected ? "all" : tag)
                  }
                  className={cn(
                    "rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-2xs"
                      : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="space-y-2.5">
            {pageData.filteredCustomers.length > 0 ? (
              pageData.filteredCustomers.map((customer) => (
                <CustomerRow key={customer.id} customer={customer} />
              ))
            ) : (
              <AdminInlineEmptyState
                message="Гостей не знайдено"
                description={
                  pageData.hasActiveFilters
                    ? "Спробуйте змінити пошуковий запит або скинути обрані фільтри."
                    : "Список гостей наповнюватиметься автоматично з новими бронюваннями."
                }
                action={
                  pageData.hasActiveFilters ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="rounded-xl"
                      onClick={() => pageData.resetFilters()}
                    >
                      Скинути фільтри
                    </Button>
                  ) : undefined
                }
              />
            )}
          </div>
        </CardContent>
      </SurfaceCard>
    </DashboardShell>
  );
}
