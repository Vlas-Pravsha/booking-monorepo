import { reservationContactSchema } from "@booking/contracts/public";
import { z } from "zod";

export const BookingSchema = reservationContactSchema.extend({
  comment: z.string().optional(),
  date: z.date({
    error: "Оберіть дату",
  }),
  guests: z.number().min(1, "Мінімум 1 гість").max(20, "Максимум 20 гостей"),
  name: z.string().min(2, "Введіть ім’я (мін. 2 символи)"),
  tableId: z.string({ error: "Оберіть столик" }).min(1, "Оберіть столик"),
  time: z.string({
    error: "Оберіть час",
  }),
});

export type BookingFormData = z.infer<typeof BookingSchema>;
