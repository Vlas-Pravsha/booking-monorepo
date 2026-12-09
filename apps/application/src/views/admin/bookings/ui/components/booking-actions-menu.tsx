"use client";

import {
  Check,
  CheckCheck,
  MoreHorizontal,
  RotateCcw,
  Utensils,
  X,
} from "lucide-react";
import { toast } from "sonner";

import type { Booking } from "@/entities/booking";
import { useAuthAccessToken } from "@/features/auth/session";
import { useUpdateBookingStatusMutation } from "@/features/booking/update-status";
import { isApiError } from "@/shared/api";
import { semanticToneStyles } from "@/shared/config";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

interface BookingActionsMenuProps {
  bookingId: string;
  status: Booking["status"];
}

export function BookingActionsMenu({
  bookingId,
  status,
}: BookingActionsMenuProps) {
  const accessToken = useAuthAccessToken();
  const updateStatusMutation = useUpdateBookingStatusMutation(accessToken);

  const handleStatusChange = (
    nextStatus: Booking["status"],
    successMessage: string
  ) => {
    updateStatusMutation.mutate(
      {
        bookingId,
        status: nextStatus,
      },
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

  const { isPending } = updateStatusMutation;

  return (
    <div className="flex items-center justify-end gap-1.5">
      {status === "pending" ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() =>
            handleStatusChange("confirmed", "Бронювання підтверджено")
          }
          className="border-success/30 bg-success/10 text-success hover:bg-success/20 hover:text-success h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium"
        >
          <Check className="h-3.5 w-3.5" />
          Підтвердити
        </Button>
      ) : null}

      {status === "confirmed" ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() =>
            handleStatusChange("seated", "Гостей позначено за столом")
          }
          className="border-info/30 bg-info/10 text-info hover:bg-info/20 hover:text-info h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium"
        >
          <Utensils className="h-3.5 w-3.5" />
          За столом
        </Button>
      ) : null}

      {status === "seated" ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={() => handleStatusChange("completed", "Візит завершено")}
          className="h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium"
        >
          <CheckCheck className="h-3.5 w-3.5" />
          Завершити
        </Button>
      ) : null}

      {status === "cancelled" || status === "completed" ? (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={isPending}
          onClick={() =>
            handleStatusChange("confirmed", "Бронювання відновлено")
          }
          className="text-muted-foreground hover:text-foreground h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Відновити
        </Button>
      ) : null}

      {status === "pending" || status === "confirmed" ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={isPending}
              aria-label="Додаткові дії"
              className="h-8 w-8 rounded-lg"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              className={semanticToneStyles.danger.text}
              onClick={() =>
                handleStatusChange("cancelled", "Бронювання скасовано")
              }
            >
              <X className="mr-2 h-4 w-4" />
              Скасувати бронювання
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
    </div>
  );
}
