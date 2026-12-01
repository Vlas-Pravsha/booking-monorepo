import { CalendarDays, Clock, Mail, Phone } from "lucide-react";

import type { Booking } from "@/entities/booking";
import {
  getBookingStatusBadgeClass,
  getBookingStatusLabel,
} from "@/entities/booking";
import { formatBookingDatetime } from "@/shared/lib/formatters";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";

import { BookingActionsMenu } from "./booking-actions-menu";

interface BookingTableRowProps {
  booking: Booking;
}

export function BookingTableRow({ booking }: BookingTableRowProps) {
  const contactLabel = booking.customerPhone || booking.customerEmail || "—";
  const ContactIcon = booking.customerPhone ? Phone : Mail;
  const { date, range } = formatBookingDatetime(booking.startAt, booking.endAt);

  return (
    <tr className="group">
      <td className="border-border/70 bg-card/82 group-hover:border-primary/15 group-hover:bg-card rounded-l-[22px] border-y border-l p-4 align-middle shadow-[0_18px_36px_-30px_rgba(15,23,42,0.2)] transition-all duration-300">
        <div className="flex items-center gap-2">
          <p className="text-foreground font-medium">{booking.customerName}</p>
          {booking.isSample ? (
            <Badge
              variant="secondary"
              className="border-warning/20 bg-warning/10 text-warning rounded-full px-2 py-0.5 text-[0.65rem] font-semibold"
            >
              Пробні дані
            </Badge>
          ) : null}
        </div>
        <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
          <ContactIcon className="h-3 w-3" />
          {contactLabel}
        </p>
      </td>

      <td className="border-border/70 bg-card/82 group-hover:border-primary/15 group-hover:bg-card border-y p-4 align-middle text-sm transition-all duration-300">
        <span className="border-border/70 bg-background/72 text-foreground inline-flex rounded-full border px-3 py-1 text-xs font-semibold">
          {booking.table}
        </span>
      </td>

      <td className="border-border/70 bg-card/82 group-hover:border-primary/15 group-hover:bg-card border-y p-4 align-middle text-sm transition-all duration-300">
        <div className="text-foreground flex items-center gap-2 font-medium">
          <CalendarDays className="text-muted-foreground h-4 w-4 shrink-0" />
          {date}
        </div>
        <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
          <Clock className="h-3 w-3 shrink-0" />
          {range}
          <span className="text-muted-foreground/50">·</span>
          {booking.duration} хв
        </p>
      </td>

      <td className="border-border/70 bg-card/82 group-hover:border-primary/15 group-hover:bg-card border-y p-4 align-middle text-sm transition-all duration-300">
        <span className="border-border/70 bg-background/72 text-foreground inline-flex rounded-full border px-3 py-1 text-xs font-semibold">
          {booking.guests} гостей
        </span>
      </td>

      <td className="border-border/70 bg-card/82 group-hover:border-primary/15 group-hover:bg-card border-y p-4 align-middle transition-all duration-300">
        <Badge
          variant="secondary"
          className={cn(
            "rounded-full px-3 py-1 font-medium",
            getBookingStatusBadgeClass(booking.status)
          )}
        >
          {getBookingStatusLabel(booking.status)}
        </Badge>
      </td>

      <td className="border-border/70 bg-card/82 group-hover:border-primary/15 group-hover:bg-card rounded-r-[22px] border-y border-r p-4 align-middle transition-all duration-300">
        <BookingActionsMenu bookingId={booking.id} status={booking.status} />
      </td>
    </tr>
  );
}
