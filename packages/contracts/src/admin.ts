import { z } from "zod";

import { restaurantSummarySchema, successResponseSchema } from "./shared";

export const BOOKING_STATUS_VALUES = [
  "pending",
  "confirmed",
  "cancelled",
  "seated",
  "completed",
] as const;

export const BOOKING_SOURCE_VALUES = ["website", "phone", "walk-in"] as const;

export const TABLE_STATUS_VALUES = [
  "available",
  "occupied",
  "reserved",
  "maintenance",
] as const;

export const TABLE_SHAPE_VALUES = ["round", "square", "rectangle"] as const;

export const TABLE_STATUS_OVERRIDE_VALUES = [
  "available",
  "maintenance",
] as const;

export const bookingStatusUpdateInputSchema = z.object({
  status: z.enum(BOOKING_STATUS_VALUES),
});

export const customerUpdateInputSchema = z.object({
  vip: z.boolean(),
});

export const tableStatusOverrideUpdateInputSchema = z.object({
  status: z.enum(TABLE_STATUS_OVERRIDE_VALUES),
});

export const bookingSchema = z.object({
  customerEmail: z.string().optional(),
  customerId: z.string().trim().min(1).optional(),
  customerName: z.string().min(1),
  customerPhone: z.string(),
  date: z.string().min(1),
  duration: z.number().int().min(0),
  endAt: z.string().min(1),
  guests: z.number().int().min(1),
  id: z.string().trim().min(1),
  isSample: z.boolean(),
  note: z.string(),
  source: z.enum(BOOKING_SOURCE_VALUES),
  startAt: z.string().min(1),
  status: z.enum(BOOKING_STATUS_VALUES),
  table: z.string().min(1),
  tableId: z.string().trim().min(1).optional(),
  time: z.string().min(1),
  totalAmount: z.number().min(0),
});

export const bookingListResponseSchema = z.object({
  bookings: z.array(bookingSchema),
  hasSampleData: z.boolean(),
  restaurant: restaurantSummarySchema.nullable(),
});

export const customerSchema = z.object({
  createdAt: z.string().min(1),
  email: z.string(),
  id: z.string().trim().min(1),
  isSample: z.boolean(),
  lastVisit: z.string(),
  lastVisitAt: z.string().min(1).optional(),
  name: z.string().min(1),
  notes: z.string(),
  phone: z.string(),
  tags: z.array(z.string()),
  totalSpent: z.number().min(0),
  vip: z.boolean(),
  visits: z.number().int().min(0),
});

export const customerListResponseSchema = z.object({
  customers: z.array(customerSchema),
  hasSampleData: z.boolean(),
  restaurant: restaurantSummarySchema.nullable(),
});

export const tableSchema = z.object({
  id: z.string().trim().min(1),
  isSample: z.boolean(),
  name: z.string().min(1),
  number: z.number().int().min(0),
  position: z.object({
    x: z.number().int().min(0),
    y: z.number().int().min(0),
  }),
  seats: z.number().int().min(1),
  shape: z.enum(TABLE_SHAPE_VALUES),
  status: z.enum(TABLE_STATUS_VALUES),
});

export const tableListResponseSchema = z.object({
  hasSampleData: z.boolean(),
  restaurant: restaurantSummarySchema.nullable(),
  tables: z.array(tableSchema),
});

export const bookingStatusUpdateResultSchema = successResponseSchema;
export const customerUpdateResultSchema = successResponseSchema;
export const tableStatusOverrideUpdateResultSchema = successResponseSchema;

export type BookingStatus = (typeof BOOKING_STATUS_VALUES)[number];
export type BookingSource = (typeof BOOKING_SOURCE_VALUES)[number];
export type TableStatus = (typeof TABLE_STATUS_VALUES)[number];
export type TableShape = (typeof TABLE_SHAPE_VALUES)[number];
export type TableStatusOverride = (typeof TABLE_STATUS_OVERRIDE_VALUES)[number];

export type BookingStatusUpdateInput = z.infer<
  typeof bookingStatusUpdateInputSchema
>;
export type CustomerUpdateInput = z.infer<typeof customerUpdateInputSchema>;
export type TableStatusOverrideUpdateInput = z.infer<
  typeof tableStatusOverrideUpdateInputSchema
>;
export type Booking = z.infer<typeof bookingSchema>;
export type BookingListResponse = z.infer<typeof bookingListResponseSchema>;
export type Customer = z.infer<typeof customerSchema>;
export type CustomerListResponse = z.infer<typeof customerListResponseSchema>;
export type Table = z.infer<typeof tableSchema>;
export type TableListResponse = z.infer<typeof tableListResponseSchema>;
export type BookingStatusUpdateResult = z.infer<
  typeof bookingStatusUpdateResultSchema
>;
export type CustomerUpdateResult = z.infer<typeof customerUpdateResultSchema>;
export type TableStatusOverrideUpdateResult = z.infer<
  typeof tableStatusOverrideUpdateResultSchema
>;
