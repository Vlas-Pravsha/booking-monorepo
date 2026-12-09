import { cn } from "@/shared/lib/utils";

import { BOOKING_STATUS_OPTIONS } from "../../model/constants";
import type { BookingFilterValue } from "../../model/constants";

interface BookingStatusFilterProps {
  counts: Record<BookingFilterValue, number>;
  onChange: (value: BookingFilterValue) => void;
  value: BookingFilterValue;
}

function getCountBadgeClass(isActive: boolean, isPendingAlert: boolean) {
  if (isActive) {
    return "bg-primary-foreground/20 text-primary-foreground";
  }

  if (isPendingAlert) {
    return "bg-warning/20 text-warning";
  }

  return "bg-background/80 text-muted-foreground";
}

export function BookingStatusFilter({
  counts,
  onChange,
  value,
}: BookingStatusFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Фільтр за статусом бронювання"
      className="flex flex-wrap gap-1.5"
    >
      {BOOKING_STATUS_OPTIONS.map((option) => {
        const isActive = value === option.value;
        const count = counts[option.value];
        const isPendingAlert = option.value === "pending" && count > 0;

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground shadow-2xs"
                : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <span>{option.label}</span>
            <span
              className={cn(
                "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums",
                getCountBadgeClass(isActive, isPendingAlert)
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
