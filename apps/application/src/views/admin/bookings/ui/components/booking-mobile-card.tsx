import { CalendarDays, Clock, Mail, Phone, Users } from "lucide-react";

import type { Booking } from "@/entities/booking";
import {
  getBookingStatusBadgeClass,
  getBookingStatusLabel,
} from "@/entities/booking";
import { formatBookingDatetime, getInitials } from "@/shared/lib/formatters";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";

import { BookingActionsMenu } from "./booking-actions-menu";

interface BookingMobileCardProps {
  booking: Booking;
}

export function BookingMobileCard({ booking }: BookingMobileCardProps) {
  const { date, range } = formatBookingDatetime(booking.startAt, booking.endAt);
  const contactLabel = booking.customerPhone || booking.customerEmail || "—";
  const ContactIcon = booking.customerPhone ? Phone : Mail;

  return (
    <div className="border-border/60 bg-background/60 space-y-3 rounded-xl border p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="bg-primary/10 text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-semibold">
            {getInitials(booking.customerName)}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="text-foreground truncate text-sm font-medium">
                {booking.customerName}
              </p>
              {booking.isSample ? (
                <Badge
                  variant="secondary"
                  className="border-warning/20 bg-warning/10 text-warning rounded-full px-2 py-0 text-[0.65rem] font-medium"
                >
                  Приклад
                </Badge>
              ) : null}
            </div>
            <p className="text-muted-foreground mt-0.5 flex items-center gap-1 text-xs">
              <ContactIcon className="h-3 w-3 shrink-0" />
              <span className="truncate">{contactLabel}</span>
            </p>
          </div>
        </div>

        <Badge
          variant="secondary"
          className={cn(
            "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium",
            getBookingStatusBadgeClass(booking.status)
          )}
        >
          {getBookingStatusLabel(booking.status)}
        </Badge>
      </div>

      <div className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
        <span className="text-foreground inline-flex items-center gap-1.5 font-medium">
          <CalendarDays className="text-muted-foreground h-3.5 w-3.5" />
          {date}
        </span>
        <span className="inline-flex items-center gap-1 tabular-nums">
          <Clock className="h-3.5 w-3.5" />
          {range}
        </span>
        <span>{booking.table}</span>
        <span className="inline-flex items-center gap-1">
          <Users className="h-3.5 w-3.5" />
          {booking.guests}
        </span>
      </div>

      {booking.note ? (
        <p className="text-muted-foreground text-xs italic">«{booking.note}»</p>
      ) : null}

      <div className="border-border/50 flex justify-end border-t pt-2.5">
        <BookingActionsMenu bookingId={booking.id} status={booking.status} />
      </div>
    </div>
  );
}
