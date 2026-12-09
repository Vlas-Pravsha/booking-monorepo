import { ArrowRight, BellRing } from "lucide-react";
import Link from "next/link";

import { Button } from "@/shared/ui/button";

interface PendingBookingsBannerProps {
  count: number;
}

export function PendingBookingsBanner({ count }: PendingBookingsBannerProps) {
  if (count <= 0) {
    return null;
  }

  return (
    <div className="border-warning/35 bg-warning/10 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="bg-warning/20 text-warning flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
          <BellRing className="h-5 w-5" />
        </div>
        <div>
          <p className="text-foreground text-sm font-semibold">
            {count === 1
              ? "Є 1 нова заявка на бронювання"
              : `Є ${count} нових заявок на бронювання`}
          </p>
          <p className="text-muted-foreground mt-0.5 text-xs">
            Підтвердіть їх, щоб гості отримали спокійну впевненість у своєму
            візиті.
          </p>
        </div>
      </div>

      <Button asChild size="sm" className="shrink-0 gap-1.5 rounded-xl">
        <Link href="/admin/bookings?status=pending">
          Переглянути
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
