import { TZDate } from "@date-fns/tz";
import {
  addDays,
  getDate,
  getHours,
  getMinutes,
  getMonth,
  getYear,
  isValid,
  parse,
} from "date-fns";

const RESTAURANT_TIME_ZONE = "Europe/Kyiv";
const RESERVATION_DATE_TIME_FORMAT = "yyyy-MM-dd HH:mm";
const NON_DIGIT_REGEX = /\D/gu;
const MIN_NORMALIZED_PHONE_DIGITS = 7;

export const buildReservationDateTime = (date: string, time: string): Date => {
  const parsedDateTime = parse(
    `${date} ${time}`,
    RESERVATION_DATE_TIME_FORMAT,
    new Date()
  );

  if (!isValid(parsedDateTime)) {
    return parsedDateTime;
  }

  return new TZDate(
    getYear(parsedDateTime),
    getMonth(parsedDateTime),
    getDate(parsedDateTime),
    getHours(parsedDateTime),
    getMinutes(parsedDateTime),
    RESTAURANT_TIME_ZONE
  );
};

export const buildReservationDayRange = (
  date: string
): { dayEnd: Date; dayStart: Date } => {
  const dayStart = buildReservationDateTime(date, "00:00");
  const dayEnd = addDays(dayStart, 1);

  return { dayEnd, dayStart };
};

export const normalizeOptionalString = (
  value: string | undefined
): string | null => {
  const normalizedValue = value?.trim();
  return normalizedValue || null;
};

export const normalizeCustomerEmail = (
  value: string | undefined
): string | null => {
  const trimmed = normalizeOptionalString(value);
  return trimmed ? trimmed.toLowerCase() : null;
};

export const normalizeCustomerPhone = (
  value: string | undefined
): string | null => {
  const trimmed = normalizeOptionalString(value);
  if (!trimmed) {
    return null;
  }

  const digits = trimmed.replaceAll(NON_DIGIT_REGEX, "");
  return digits.length >= MIN_NORMALIZED_PHONE_DIGITS ? digits : null;
};

export { addMinutes } from "date-fns";
