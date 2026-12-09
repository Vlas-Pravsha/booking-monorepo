"use client";

import { Menu, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { useMyRestaurantQuery } from "@/entities/restaurant";
import { useAuthAccessToken } from "@/features/auth/session";
import { Button } from "@/shared/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/sheet";

import { AdminFooter } from "../../footer";
import { AdminSidebar } from "../../sidebar";

interface AdminShellProps {
  children: React.ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const accessToken = useAuthAccessToken();
  const restaurantQuery = useMyRestaurantQuery(
    accessToken,
    Boolean(accessToken)
  );
  const restaurantName = restaurantQuery.data?.name || "TableReserve";

  return (
    <div className="admin-experience bg-muted/25 flex min-h-screen">
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:block lg:w-68">
        <AdminSidebar className="h-full" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-68">
        <header className="border-border/70 bg-card/95 sticky top-0 z-30 flex h-16 items-center justify-between border-b px-4 backdrop-blur-md sm:px-6 lg:hidden">
          <Link href="/admin" className="flex min-w-0 items-center gap-3">
            <div className="bg-primary text-primary-foreground flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
              <UtensilsCrossed className="h-4 w-4" />
            </div>
            <span className="text-foreground truncate text-base font-semibold">
              {restaurantName}
            </span>
          </Link>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-xl"
                aria-label="Відкрити меню"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-76 p-0">
              <SheetHeader className="sr-only">
                <SheetTitle>Меню кабінету</SheetTitle>
                <SheetDescription>
                  Навігація по розділах керування закладом
                </SheetDescription>
              </SheetHeader>
              <AdminSidebar
                className="border-r-0"
                onNavigate={() => setIsMobileMenuOpen(false)}
              />
            </SheetContent>
          </Sheet>
        </header>

        <div className="admin-shell flex-1 px-4 py-6 sm:px-6 lg:px-8 xl:px-10 xl:py-8">
          <main className="mx-auto w-full max-w-[1600px]">{children}</main>
        </div>

        <div className="px-4 pb-6 sm:px-6 lg:px-8 xl:px-10">
          <div className="mx-auto w-full max-w-[1600px]">
            <AdminFooter />
          </div>
        </div>
      </div>
    </div>
  );
}
