import { cn } from "@/shared/lib/utils";

import { getFillColor } from "../../lib/get-fill-color";
import type { OccupancySlot } from "../../model/types";

interface OccupancySlotItemProps {
  slot: OccupancySlot;
}

function getBookingsLabel(count: number): string {
  if (count === 0) {
    return "Вільно";
  }

  if (count === 1) {
    return "1 бронювання";
  }

  if (count >= 2 && count <= 4) {
    return `${count} бронювання`;
  }

  return `${count} бронювань`;
}

export function OccupancySlotItem({ slot }: OccupancySlotItemProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-foreground font-medium tabular-nums">
          {slot.time}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-xs">
            {getBookingsLabel(slot.bookings)}
          </span>
          <span className="text-foreground min-w-9 text-right text-xs font-semibold tabular-nums">
            {slot.fill}%
          </span>
        </div>
      </div>

      <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            getFillColor(slot.fill)
          )}
          style={{ width: `${slot.fill}%` }}
        />
      </div>
    </div>
  );
}
