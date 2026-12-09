import type { ReservationAvailableTable } from "@booking/contracts/public";

import { cn } from "@/shared/lib/utils";

import { bookingLabelClass } from "../lib/booking-form";
import { BookingFieldError } from "./booking-field-error";

interface BookingTablesSectionProps {
  availableTables: ReservationAvailableTable[];
  errorMessage?: string;
  guestsCount: number;
  isLoadingTables: boolean;
  onSelectTable: (tableId: string) => void;
  selectedTableId?: string;
  shouldShowTables: boolean;
}

export function BookingTablesSection({
  availableTables,
  errorMessage,
  guestsCount,
  isLoadingTables,
  onSelectTable,
  selectedTableId,
  shouldShowTables,
}: BookingTablesSectionProps) {
  return (
    <fieldset className="space-y-3">
      <legend className={bookingLabelClass}>Столик</legend>
      {shouldShowTables ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {isLoadingTables ? (
            <div className="col-span-full rounded-[1.15rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/55">
              Перевіряємо вільні столики...
            </div>
          ) : null}

          {!isLoadingTables && availableTables.length === 0 ? (
            <div className="col-span-full rounded-[1.15rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/55">
              На цей час немає вільних столиків для {guestsCount} гостей.
            </div>
          ) : null}

          {isLoadingTables
            ? null
            : availableTables.map((table) => {
                const isSelected = selectedTableId === table.id;

                return (
                  <button
                    key={table.id}
                    type="button"
                    onClick={() => onSelectTable(table.id)}
                    className={cn(
                      "min-h-16 rounded-[1.15rem] border px-4 py-3 text-left transition-all duration-200",
                      isSelected
                        ? "border-[#f4e3cb]/50 bg-[#f4e3cb] text-[#15110d] shadow-[0_18px_40px_-30px_rgba(244,227,203,0.85)]"
                        : "border-white/10 bg-white/[0.04] text-white/72 hover:border-white/18 hover:bg-white/[0.08] hover:text-white"
                    )}
                  >
                    <span className="block text-sm font-semibold">
                      {table.name}
                    </span>
                    <span
                      className={cn(
                        "mt-1 block text-xs",
                        isSelected ? "text-[#15110d]/62" : "text-white/40"
                      )}
                    >
                      до {table.seats} гостей
                    </span>
                  </button>
                );
              })}
        </div>
      ) : (
        <div className="rounded-[1.15rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/45">
          Спершу оберіть дату та час, щоб побачити доступні столики.
        </div>
      )}
      <BookingFieldError message={errorMessage} />
    </fieldset>
  );
}
