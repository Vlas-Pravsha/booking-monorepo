import { cn } from "@/shared/lib/utils";

import { getFillColor } from "../../lib/get-fill-color";
import type { OccupancySlot } from "../../model/types";

interface OccupancySlotItemProps {
  slot: OccupancySlot;
}

export function OccupancySlotItem({ slot }: OccupancySlotItemProps) {
  return (
    <div className="bg-card rounded-xl border p-4 shadow-sm">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground font-medium">{slot.time}</span>
        <span className="text-foreground font-semibold">
          {slot.bookings} бронювань
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-1000 ease-out",
              getFillColor(slot.fill)
            )}
            style={{ width: `${slot.fill}%` }}
          />
        </div>
        <span className="text-muted-foreground bg-background ml-3 rounded-md border px-2 py-0.5 text-xs font-semibold">
          {slot.fill}%
        </span>
      </div>
    </div>
  );
}
