import type { ReservationCreateInput } from "../../contracts/zod/public";
import type { PrismaExecutor } from "../../core/types";
import type { Prisma } from "../../generated/prisma/client.js";
import {
  normalizeCustomerEmail,
  normalizeCustomerPhone,
  normalizeOptionalString,
} from "./utils";

type BookingCustomerInput = Pick<
  ReservationCreateInput,
  "email" | "name" | "phone"
>;

interface NormalizedContacts {
  email: string | null;
  name: string;
  normalizedPhone: string | null;
  phone: string | null;
}

const existingCustomerSelect = {
  email: true,
  id: true,
  name: true,
  normalizedEmail: true,
  normalizedPhone: true,
  phone: true,
} satisfies Prisma.CustomerSelect;

type ExistingCustomerRecord = Prisma.CustomerGetPayload<{
  select: typeof existingCustomerSelect;
}>;

const normalizeBookingContacts = (
  input: BookingCustomerInput
): NormalizedContacts => ({
  email: normalizeCustomerEmail(input.email),
  name: input.name.trim(),
  normalizedPhone: normalizeCustomerPhone(input.phone),
  phone: normalizeOptionalString(input.phone),
});

const buildCustomerContactFilters = (
  contacts: NormalizedContacts
): Prisma.CustomerWhereInput[] => {
  const filters: Prisma.CustomerWhereInput[] = [];

  if (contacts.email) {
    filters.push(
      { normalizedEmail: contacts.email },
      { email: contacts.email }
    );
  }
  if (contacts.normalizedPhone) {
    filters.push({ normalizedPhone: contacts.normalizedPhone });
  }
  if (contacts.phone) {
    filters.push({ phone: contacts.phone });
  }

  return filters;
};

const mergeCustomerData = (
  existing: ExistingCustomerRecord,
  incoming: NormalizedContacts
) => ({
  email: incoming.email ?? existing.email,
  name: incoming.name || existing.name,
  normalizedEmail:
    incoming.email ??
    existing.normalizedEmail ??
    normalizeCustomerEmail(existing.email ?? undefined),
  normalizedPhone:
    incoming.normalizedPhone ??
    existing.normalizedPhone ??
    normalizeCustomerPhone(existing.phone ?? undefined),
  phone: incoming.phone ?? existing.phone,
});

export const findOrUpsertBookingCustomer = async (
  tx: PrismaExecutor,
  restaurantId: string,
  input: BookingCustomerInput
): Promise<{ id: string }> => {
  const contacts = normalizeBookingContacts(input);
  const contactFilters = buildCustomerContactFilters(contacts);

  const existingCustomer =
    contactFilters.length > 0
      ? await tx.customer.findFirst({
          orderBy: { createdAt: "asc" },
          select: existingCustomerSelect,
          where: { OR: contactFilters, restaurantId },
        })
      : null;

  if (existingCustomer) {
    return tx.customer.update({
      data: mergeCustomerData(existingCustomer, contacts),
      select: { id: true },
      where: { id: existingCustomer.id },
    });
  }

  return tx.customer.create({
    data: {
      email: contacts.email,
      name: contacts.name,
      normalizedEmail: contacts.email,
      normalizedPhone: contacts.normalizedPhone,
      phone: contacts.phone,
      restaurantId,
    },
    select: { id: true },
  });
};
