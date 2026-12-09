import type { ReservationSlot } from "@booking/contracts/public";

import { cn } from "@/shared/lib/utils";

import { bookingLabelClass } from "../lib/booking-form";
import { BookingFieldError } from "./booking-field-error";

interface BookingTimeSlotsSectionProps {
  errorMessage?: string;
  guestsCount: number;
  isClosedDay: boolean;
  isLoadingSlots: boolean;
  isSlotsError: boolean;
  onSelectTime: (time: string) => void;
  selectedDate?: Date;
  selectedTime?: string;
  timeSlots: ReservationSlot[];
}

function getTimeSlotButtonClass(isSelected: boolean, isAvailable: boolean) {
  if (!isAvailable) {
    return "cursor-not-allowed border-white/6 bg-white/[0.02] text-white/25";
  }

  if (isSelected) {
    return "border-[#f4e3cb]/50 bg-[#f4e3cb] text-[#15110d] shadow-[0_18px_40px_-30px_rgba(244,227,203,0.85)]";
  }

  return "border-white/10 bg-white/[0.04] text-white/72 hover:border-white/18 hover:bg-white/[0.08] hover:text-white";
}

function getSlotsStatusMessage({
  guestsCount,
  hasAvailableSlot,
  isClosedDay,
  isLoadingSlots,
  isSlotsError,
}: {
  guestsCount: number;
  hasAvailableSlot: boolean;
  isClosedDay: boolean;
  isLoadingSlots: boolean;
  isSlotsError: boolean;
}): string | null {
  if (isLoadingSlots) {
    return "Завантажуємо доступні часові слоти...";
  }

  if (isSlotsError) {
    return "Не вдалося завантажити доступний час. Спробуйте ще раз.";
  }

  if (isClosedDay) {
    return "У цей день ресторан зачинений. Оберіть іншу дату.";
  }

  if (!hasAvailableSlot) {
    return `На цю дату немає доступних слотів для ${guestsCount} гостей.`;
  }

  return null;
}

export function BookingTimeSlotsSection({
  errorMessage,
  guestsCount,
  isClosedDay,
  isLoadingSlots,
  isSlotsError,
  onSelectTime,
  selectedDate,
  selectedTime,
  timeSlots,
}: BookingTimeSlotsSectionProps) {
  const hasAvailableSlot = timeSlots.some((slot) => slot.available);
  const statusMessage = getSlotsStatusMessage({
    guestsCount,
    hasAvailableSlot,
    isClosedDay,
    isLoadingSlots,
    isSlotsError,
  });
  const shouldShowGrid =
    !(isLoadingSlots || isSlotsError || isClosedDay) && timeSlots.length > 0;

  return (
    <fieldset className="space-y-3">
      <legend className={bookingLabelClass}>Час</legend>
      {selectedDate ? (
        <div className="space-y-3">
          {statusMessage ? (
            <div className="rounded-[1.15rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/55">
              {statusMessage}
            </div>
          ) : null}

          {shouldShowGrid ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
              {timeSlots.map((slot) => (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!slot.available}
                  onClick={() => onSelectTime(slot.time)}
                  className={cn(
                    "h-13 rounded-[1.15rem] border px-4 text-sm font-semibold transition-all duration-200",
                    getTimeSlotButtonClass(
                      selectedTime === slot.time,
                      slot.available
                    )
                  )}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="rounded-[1.15rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/45">
          Спершу оберіть дату, щоб побачити доступні часові слоти.
        </div>
      )}
      <BookingFieldError message={errorMessage} />
    </fieldset>
  );
}
