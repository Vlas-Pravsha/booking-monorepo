"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { isApiError } from "@/shared/api";

import {
  useMakeReservation,
  useReservationAvailability,
  useReservationSlots,
} from "../api/use-make-reservation";
import { BookingSchema } from "../model/schema";
import type { BookingFormData } from "../model/schema";
import { BookingContactsStep } from "./booking-contacts-step";
import { BookingDetailsStep } from "./booking-details-step";
import { BookingStepHeader } from "./booking-step-header";
import { BookingSuccessState } from "./booking-success-state";

const defaultBookingFormValues = {
  comment: "",
  email: "",
  guests: 2,
  phone: "",
  tableId: "",
  time: "",
} satisfies Partial<BookingFormData>;

interface BookingFormProps {
  restaurantDomain: string;
}

export function BookingForm({ restaurantDomain }: BookingFormProps) {
  const [step, setStep] = React.useState<1 | 2>(1);
  const [isCalendarOpen, setIsCalendarOpen] = React.useState(false);
  const { isPending, isSuccess, mutate, reset } =
    useMakeReservation(restaurantDomain);

  const {
    control,
    register,
    handleSubmit,
    reset: resetForm,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<BookingFormData>({
    defaultValues: defaultBookingFormValues,
    resolver: zodResolver(BookingSchema),
  });

  const selectedDate = useWatch({ control, name: "date" });
  const selectedTime = useWatch({ control, name: "time" });
  const guestsCount = useWatch({ control, defaultValue: 2, name: "guests" });
  const selectedTableId = useWatch({ control, name: "tableId" });
  const slotsQuery = useReservationSlots(
    restaurantDomain,
    selectedDate,
    guestsCount
  );
  const availabilityQuery = useReservationAvailability(
    restaurantDomain,
    selectedDate,
    selectedTime,
    guestsCount
  );

  const handleBookingReset = React.useCallback(() => {
    reset();
    resetForm(defaultBookingFormValues);
    setIsCalendarOpen(false);
    setStep(1);
  }, [reset, resetForm]);

  const handleContinue = React.useCallback(async () => {
    if (await trigger(["date", "guests", "time", "tableId"])) {
      setStep(2);
    }
  }, [trigger]);

  const handleBookingSubmit = (data: BookingFormData) => {
    mutate(data, {
      onError: (error) => {
        toast.error(
          isApiError(error)
            ? error.message
            : "Не вдалося створити бронювання. Спробуйте ще раз."
        );
      },
      onSuccess: () => {
        toast.success("Бронювання успішно створено!");
      },
    });
  };

  if (isSuccess) {
    return <BookingSuccessState onReset={handleBookingReset} />;
  }

  return (
    <form onSubmit={handleSubmit(handleBookingSubmit)} className="space-y-7">
      <BookingStepHeader step={step} />

      {step === 1 ? (
        <BookingDetailsStep
          errors={errors}
          guestsCount={guestsCount}
          isCalendarOpen={isCalendarOpen}
          isClosedDay={slotsQuery.data?.isClosed ?? false}
          isLoadingSlots={slotsQuery.isFetching}
          isSlotsError={slotsQuery.isError}
          onCalendarOpenChange={setIsCalendarOpen}
          onContinue={handleContinue}
          availableTables={availabilityQuery.data?.tables ?? []}
          isLoadingTables={availabilityQuery.isFetching}
          selectedDate={selectedDate}
          selectedTableId={selectedTableId}
          selectedTime={selectedTime}
          setValue={setValue}
          timeSlots={slotsQuery.data?.slots ?? []}
        />
      ) : (
        <BookingContactsStep
          errors={errors}
          guestsCount={guestsCount}
          isPending={isPending}
          onBack={() => setStep(1)}
          register={register}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
        />
      )}
    </form>
  );
}
