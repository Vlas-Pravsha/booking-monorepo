"use client";

import {
  CalendarDays,
  ExternalLink,
  Home,
  LogOut,
  Moon,
  Settings,
  Sun,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentType } from "react";
import { toast } from "sonner";

import { useBookingsQuery } from "@/entities/booking";
import { useMyRestaurantQuery } from "@/entities/restaurant";
import {
  clearSession,
  useAuthAccessToken,
  useAuthCurrentUser,
  useAuthSession,
  useLogoutMutation,
} from "@/features/auth/session";
import { getInitials } from "@/shared/lib/formatters";
import { useAppDispatch } from "@/shared/lib/store";
import { buildTenantSiteUrl } from "@/shared/lib/tenant";
import { cn } from "@/shared/lib/utils";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";

interface NavItem {
  badgeCount?: number;
  href: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
}

const BASE_NAV_ITEMS: readonly NavItem[] = [
  {
    href: "/admin",
    icon: Home,
    title: "Головна",
  },
  {
    href: "/admin/bookings",
    icon: CalendarDays,
    title: "Бронювання",
  },
  {
    href: "/admin/tables",
    icon: UtensilsCrossed,
    title: "Зал і столи",
  },
  {
    href: "/admin/customers",
    icon: Users,
    title: "Гості",
  },
  {
    href: "/admin/settings",
    icon: Settings,
    title: "Налаштування",
  },
];

const isNavItemActive = (pathname: string, href: string) => {
  if (href === "/admin") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
};

interface SidebarNavItemProps extends NavItem {
  isActive: boolean;
  onNavigate?: () => void;
}

function SidebarNavItem({
  badgeCount = 0,
  href,
  icon: Icon,
  isActive,
  onNavigate,
  title,
}: SidebarNavItemProps) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-[0.95rem] font-medium transition-colors duration-150",
        isActive
          ? "bg-primary text-primary-foreground shadow-xs"
          : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
      )}
    >
      <span className="flex items-center gap-3">
        <Icon className="h-5 w-5 shrink-0" />
        <span>{title}</span>
      </span>

      {badgeCount > 0 ? (
        <span
          className={cn(
            "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold tabular-nums",
            isActive
              ? "bg-primary-foreground/20 text-primary-foreground"
              : "bg-warning/15 text-warning"
          )}
        >
          {badgeCount}
        </span>
      ) : null}
    </Link>
  );
}

export interface AdminSidebarProps {
  className?: string;
  onNavigate?: () => void;
}

export function AdminSidebar({ className, onNavigate }: AdminSidebarProps) {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const router = useRouter();
  const session = useAuthSession();
  const accessToken = useAuthAccessToken();
  const currentUser = useAuthCurrentUser();
  const logoutMutation = useLogoutMutation();
  const { resolvedTheme, setTheme } = useTheme();

  const restaurantQuery = useMyRestaurantQuery(
    accessToken,
    Boolean(accessToken)
  );
  const bookingsQuery = useBookingsQuery(accessToken);

  const restaurant = restaurantQuery.data;
  const pendingBookingsCount = (bookingsQuery.data?.bookings ?? []).filter(
    ({ status }) => status === "pending"
  ).length;

  const handleLogout = () => {
    if (!session?.refreshToken) {
      dispatch(clearSession());
      router.replace("/login");
      return;
    }

    logoutMutation.mutate(session.refreshToken, {
      onSettled: () => {
        dispatch(clearSession());
        toast.success("Ви вийшли з акаунту");
        router.replace("/login");
      },
    });
  };

  const handleToggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const fullName = [currentUser?.firstName, currentUser?.lastName]
    .filter(Boolean)
    .join(" ");
  const userDisplayName = fullName || "Адміністратор";
  const userEmail = currentUser?.email || "";

  return (
    <aside
      className={cn(
        "border-border/70 bg-card flex h-full w-full flex-col border-r px-3.5 py-5",
        className
      )}
    >
      <div className="mb-6 flex items-center gap-3 px-2">
        <div className="bg-primary text-primary-foreground flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-xs">
          <UtensilsCrossed className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-foreground truncate text-base font-semibold tracking-tight">
            {restaurant?.name || "TableReserve"}
          </p>
          <p className="text-muted-foreground truncate text-xs">
            Кабінет закладу
          </p>
        </div>
      </div>

      <nav
        aria-label="Навігація кабінету"
        className="admin-nav-scroll flex-1 space-y-1 overflow-y-auto"
      >
        {BASE_NAV_ITEMS.map((item) => (
          <SidebarNavItem
            key={item.href}
            {...item}
            badgeCount={
              item.href === "/admin/bookings" ? pendingBookingsCount : 0
            }
            isActive={isNavItemActive(pathname, item.href)}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      <div className="border-border/60 mt-4 space-y-2 border-t pt-4">
        {restaurant?.domain ? (
          <Link
            href={buildTenantSiteUrl(restaurant.domain)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className="border-border/70 bg-muted/40 text-foreground hover:bg-muted flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors"
          >
            <span className="truncate">Відкрити сайт закладу</span>
            <ExternalLink className="text-muted-foreground h-4 w-4 shrink-0" />
          </Link>
        ) : null}

        <button
          type="button"
          onClick={handleToggleTheme}
          className="text-muted-foreground hover:bg-muted/70 hover:text-foreground flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors"
        >
          <Sun className="hidden h-4 w-4 dark:block" />
          <Moon className="block h-4 w-4 dark:hidden" />
          <span>Змінити тему</span>
        </button>

        <div className="bg-muted/35 flex items-center gap-3 rounded-xl px-3 py-2.5">
          <Avatar className="h-9 w-9 shrink-0">
            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
              {getInitials(userDisplayName)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="text-foreground truncate text-sm font-medium">
              {userDisplayName}
            </p>
            {userEmail ? (
              <p className="text-muted-foreground truncate text-xs">
                {userEmail}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Вийти з акаунту"
            title="Вийти"
            className="text-muted-foreground hover:bg-danger/10 hover:text-danger rounded-lg p-1.5 transition-colors"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
