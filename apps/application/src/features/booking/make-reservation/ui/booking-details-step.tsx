import type {
  ReservationAvailableTable,
  ReservationSlot,
} from "@booking/contracts/public";
import { format, isBefore, startOfToday } from "date-fns";
import { uk } from "date-fns/locale";
import { CalendarDays, Minus, Plus } from "lucide-react";
import type { FieldErrors, UseFormSetValue } from "react-hook-form";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Calendar } from "@/shared/ui/calendar";
import { Label } from "@/shared/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";

import {
  bookingControlClass,
  bookingLabelClass,
  bookingPrimaryButtonClass,
  getNextGuestsCount,
  setBookingFormValue,
} from "../lib/booking-form";
import type { BookingFormData } from "../model/schema";
import { BookingFieldError } from "./booking-field-error";
import { BookingTablesSection } from "./booking-tables-section";
import { BookingTimeSlotsSection } from "./booking-time-slots-section";

interface BookingDetailsStepProps {
  availableTables: ReservationAvailableTable[];
  errors: FieldErrors<BookingFormData>;
  guestsCount: number;
  isCalendarOpen: boolean;
  isClosedDay: boolean;
  isLoadingSlots: boolean;
  isLoadingTables: boolean;
  isSlotsError: boolean;
  onCalendarOpenChange: (isOpen: boolean) => void;
  onContinue: () => void;
  selectedDate?: Date;
  selectedTableId?: string;
  selectedTime?: string;
  setValue: UseFormSetValue<BookingFormData>;
  timeSlots: ReservationSlot[];
}

export function BookingDetailsStep({
  availableTables,
  errors,
  guestsCount,
  isCalendarOpen,
  isClosedDay,
  isLoadingSlots,
  isLoadingTables,
  isSlotsError,
  onCalendarOpenChange,
  onContinue,
  selectedDate,
  selectedTableId,
  selectedTime,
  setValue,
  timeSlots,
}: BookingDetailsStepProps) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="booking-date-trigger" className={bookingLabelClass}>
            Дата
          </Label>
          <Popover open={isCalendarOpen} onOpenChange={onCalendarOpenChange}>
            <PopoverTrigger asChild>
              <button
                id="booking-date-trigger"
                type="button"
                className={cn(
                  bookingControlClass,
                  "flex w-full items-center justify-between text-left",
                  !selectedDate && "text-white/34"
                )}
              >
                <span className="truncate text-sm font-medium">
                  {selectedDate
                    ? format(selectedDate, "d MMMM yyyy", { locale: uk })
                    : "Оберіть дату візиту"}
                </span>
                <CalendarDays className="h-4 w-4 shrink-0 text-white/55" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              sideOffset={12}
              className="w-auto rounded-[1.5rem] border-white/10 bg-[#111113]/95 p-3 text-white shadow-[0_24px_80px_-36px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            >
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => {
                  if (!date) {
                    return;
                  }

                  setBookingFormValue(setValue, "date", date);
                  onCalendarOpenChange(false);
                }}
                disabled={(date) => isBefore(date, startOfToday())}
                classNames={{
                  day_button:
                    "h-10 w-10 rounded-xl border border-transparent text-sm font-medium text-white transition-colors hover:border-white/10 hover:bg-white/[0.08]",
                }}
              />
            </PopoverContent>
          </Popover>
          <BookingFieldError message={errors.date?.message} />
        </div>

        <fieldset className="space-y-2">
          <legend className={bookingLabelClass}>Гостей</legend>
          <div
            className={cn(
              bookingControlClass,
              "flex items-center justify-between gap-3 px-3"
            )}
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Зменшити кількість гостей"
              className="h-11 w-11 rounded-[1rem] text-white/70 hover:bg-white/[0.08] hover:text-white"
              onClick={() =>
                setBookingFormValue(
                  setValue,
                  "guests",
                  getNextGuestsCount(guestsCount, "decrease")
                )
              }
            >
              <Minus className="h-4 w-4" />
            </Button>
            <div className="flex flex-1 flex-col items-center justify-center leading-none">
              <span className="text-lg font-semibold text-white">
                {guestsCount}
              </span>
              <span className="mt-1 text-[0.7rem] tracking-[0.18em] text-white/35 uppercase">
                гостей
              </span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Збільшити кількість гостей"
              className="h-11 w-11 rounded-[1rem] text-white/70 hover:bg-white/[0.08] hover:text-white"
              onClick={() =>
                setBookingFormValue(
                  setValue,
                  "guests",
                  getNextGuestsCount(guestsCount, "increase")
                )
              }
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </fieldset>
      </div>

      <BookingTimeSlotsSection
        errorMessage={errors.time?.message}
        guestsCount={guestsCount}
        isClosedDay={isClosedDay}
        isLoadingSlots={isLoadingSlots}
        isSlotsError={isSlotsError}
        onSelectTime={(time) => setBookingFormValue(setValue, "time", time)}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        timeSlots={timeSlots}
      />

      <BookingTablesSection
        availableTables={availableTables}
        errorMessage={errors.tableId?.message}
        guestsCount={guestsCount}
        isLoadingTables={isLoadingTables}
        onSelectTable={(tableId) =>
          setBookingFormValue(setValue, "tableId", tableId)
        }
        selectedTableId={selectedTableId}
        shouldShowTables={Boolean(selectedDate && selectedTime)}
      />

      <Button
        type="button"
        className={bookingPrimaryButtonClass}
        disabled={!selectedDate || !selectedTime || !selectedTableId}
        onClick={onContinue}
      >
        Далі
      </Button>
    </div>
  );
}
