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

interface BookingTableRowProps {
  booking: Booking;
}

function getContactHref(booking: Booking): string | null {
  if (booking.customerPhone) {
    return `tel:${booking.customerPhone}`;
  }

  if (booking.customerEmail) {
    return `mailto:${booking.customerEmail}`;
  }

  return null;
}

export function BookingTableRow({ booking }: BookingTableRowProps) {
  const { date, range } = formatBookingDatetime(booking.startAt, booking.endAt);
  const contactHref = getContactHref(booking);
  const contactLabel = booking.customerPhone || booking.customerEmail || "—";
  const ContactIcon = booking.customerPhone ? Phone : Mail;

  return (
    <tr className="border-border/60 hover:bg-muted/35 border-b transition-colors last:border-b-0">
      <td
        aria-label={booking.customerName}
        className="px-4 py-3.5 align-middle"
      >
        <div className="flex items-center gap-3">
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

            {contactHref ? (
              <a
                href={contactHref}
                className="text-muted-foreground hover:text-foreground mt-0.5 inline-flex items-center gap-1 text-xs transition-colors"
              >
                <ContactIcon className="h-3 w-3 shrink-0" />
                <span>{contactLabel}</span>
              </a>
            ) : (
              <p className="text-muted-foreground mt-0.5 text-xs">
                {contactLabel}
              </p>
            )}

            {booking.note ? (
              <p className="text-muted-foreground/90 mt-1 line-clamp-1 max-w-xs text-xs italic">
                «{booking.note}»
              </p>
            ) : null}
          </div>
        </div>
      </td>

      <td className="px-4 py-3.5 align-middle text-sm">
        <span className="text-foreground font-medium">{booking.table}</span>
      </td>

      <td className="px-4 py-3.5 align-middle text-sm">
        <div className="text-foreground flex items-center gap-1.5 font-medium">
          <CalendarDays className="text-muted-foreground h-3.5 w-3.5 shrink-0" />
          <span>{date}</span>
        </div>
        <p className="text-muted-foreground mt-0.5 flex items-center gap-1 text-xs tabular-nums">
          <Clock className="h-3 w-3 shrink-0" />
          <span>{range}</span>
        </p>
      </td>

      <td className="px-4 py-3.5 align-middle text-sm">
        <span className="text-foreground inline-flex items-center gap-1.5 font-medium tabular-nums">
          <Users className="text-muted-foreground h-3.5 w-3.5" />
          {booking.guests}
        </span>
      </td>

      <td className="px-4 py-3.5 align-middle">
        <Badge
          variant="secondary"
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-medium",
            getBookingStatusBadgeClass(booking.status)
          )}
        >
          {getBookingStatusLabel(booking.status)}
        </Badge>
      </td>

      <td className="px-4 py-3.5 text-right align-middle">
        <BookingActionsMenu bookingId={booking.id} status={booking.status} />
      </td>
    </tr>
  );
}
