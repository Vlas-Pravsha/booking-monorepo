import type { Booking } from "@/entities/booking";
import {
  getBookingStatusBadgeClass,
  getBookingStatusLabel,
} from "@/entities/booking";
import { surfaceClassNames } from "@/shared/config";
import { getInitials } from "@/shared/lib/formatters";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";

interface RecentBookingItemProps {
  booking: Booking;
}

export function RecentBookingItem({ booking }: RecentBookingItemProps) {
  return (
    <div
      className={cn(
        surfaceClassNames.frostedRow,
        "flex items-center justify-between gap-4"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 text-primary flex h-10 w-10 items-center justify-center rounded-lg text-sm font-semibold">
          {getInitials(booking.customerName)}
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="text-foreground text-sm font-medium">
              {booking.customerName}
            </p>
            {booking.isSample ? (
              <Badge className="border-warning/20 bg-warning/10 text-warning rounded-full px-2 py-0.5 text-[0.65rem] font-semibold">
                Пробні дані
              </Badge>
            ) : null}
          </div>
          <p className="text-muted-foreground text-xs">
            {`${booking.table} • ${booking.date} о ${booking.time}`}
          </p>
        </div>
      </div>

      <Badge
        className={cn(
          "rounded-md px-2 py-0.5 text-xs font-medium",
          getBookingStatusBadgeClass(booking.status)
        )}
      >
        {getBookingStatusLabel(booking.status)}
      </Badge>
    </div>
  );
}
