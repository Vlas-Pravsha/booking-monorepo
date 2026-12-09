"use client";

import { Check, Users } from "lucide-react";
import { toast } from "sonner";

import type { Booking } from "@/entities/booking";
import {
  getBookingStatusBadgeClass,
  getBookingStatusLabel,
} from "@/entities/booking";
import { useAuthAccessToken } from "@/features/auth/session";
import { useUpdateBookingStatusMutation } from "@/features/booking/update-status";
import { isApiError } from "@/shared/api";
import { getInitials } from "@/shared/lib/formatters";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

interface RecentBookingItemProps {
  booking: Booking;
}

export function RecentBookingItem({ booking }: RecentBookingItemProps) {
  const accessToken = useAuthAccessToken();
  const updateStatusMutation = useUpdateBookingStatusMutation(accessToken);

  const handleQuickAction = (
    nextStatus: Booking["status"],
    successMessage: string
  ) => {
    updateStatusMutation.mutate(
      { bookingId: booking.id, status: nextStatus },
      {
        onError: (error) => {
          toast.error(
            isApiError(error)
              ? error.message
              : "Не вдалося оновити статус бронювання."
          );
        },
        onSuccess: () => {
          toast.success(successMessage);
        },
      }
    );
  };

  return (
    <div className="border-border/60 bg-background/60 hover:bg-muted/35 flex flex-col gap-3 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3.5">
        <div className="bg-primary/10 text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-semibold">
          {getInitials(booking.customerName)}
        </div>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-foreground truncate text-base font-medium">
              {booking.customerName}
            </p>
            {booking.isSample ? (
              <Badge
                variant="secondary"
                className="border-warning/20 bg-warning/10 text-warning rounded-full px-2.5 py-0.5 text-xs font-medium"
              >
                Приклад
              </Badge>
            ) : null}
          </div>
          <p className="text-muted-foreground flex flex-wrap items-center gap-2 text-sm">
            <span>
              {booking.date}, {booking.time}
            </span>
            <span>·</span>
            <span>{booking.table}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {booking.guests}
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2.5">
        {booking.status === "pending" ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={updateStatusMutation.isPending}
            onClick={() =>
              handleQuickAction("confirmed", "Бронювання підтверджено")
            }
            className="border-success/30 bg-success/10 text-success hover:bg-success/20 hover:text-success h-9 gap-1.5 rounded-xl px-3.5 text-sm font-medium"
          >
            <Check className="h-4 w-4" />
            Підтвердити
          </Button>
        ) : null}

        {booking.status === "confirmed" ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={updateStatusMutation.isPending}
            onClick={() =>
              handleQuickAction("seated", "Гостей позначено за столом")
            }
            className="h-9 gap-1.5 rounded-xl px-3.5 text-sm font-medium"
          >
            За столом
          </Button>
        ) : null}

        <Badge
          variant="secondary"
          className={cn(
            "rounded-full px-3 py-1 text-xs font-medium",
            getBookingStatusBadgeClass(booking.status)
          )}
        >
          {getBookingStatusLabel(booking.status)}
        </Badge>
      </div>
    </div>
  );
}
