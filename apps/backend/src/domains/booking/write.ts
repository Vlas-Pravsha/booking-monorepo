import type { ReservationCreateInput } from "../../contracts/zod/public";
import { ApiError } from "../../core/errors/api-error";
import type { AppPrismaClient, PrismaExecutor } from "../../core/types";
import { Prisma } from "../../generated/prisma/client.js";
import { findOrUpsertBookingCustomer } from "./customer";
import { findAvailableTableById } from "./read";
import { normalizeCustomerEmail, normalizeOptionalString } from "./utils";

interface CreatePublicBookingInput {
  endAt: Date;
  input: ReservationCreateInput;
  restaurantId: string;
  startAt: Date;
}

const acquireTableBookingLock = async (
  tx: PrismaExecutor,
  restaurantId: string,
  tableId: string
): Promise<void> => {
  const lockKey = `booking:${restaurantId}:${tableId}`;
  await tx.$executeRaw(
    Prisma.sql`SELECT pg_advisory_xact_lock(hashtext(${lockKey}))`
  );
};

export const createPublicBookingRecord = (
  prisma: AppPrismaClient,
  { endAt, input, restaurantId, startAt }: CreatePublicBookingInput
) =>
  prisma.$transaction(async (tx) => {
    await acquireTableBookingLock(tx, restaurantId, input.tableId);

    const availableTable = await findAvailableTableById(
      tx,
      restaurantId,
      input.tableId,
      input.guests,
      startAt,
      endAt
    );

    if (!availableTable) {
      throw ApiError.conflict("Обраний столик уже недоступний на цей час");
    }

    const customer = await findOrUpsertBookingCustomer(tx, restaurantId, input);

    return tx.booking.create({
      data: {
        customerEmail: normalizeCustomerEmail(input.email),
        customerId: customer.id,
        customerName: input.name.trim(),
        customerPhone: normalizeOptionalString(input.phone),
        endAt,
        guestCount: input.guests,
        note: input.comment?.trim() ?? "",
        restaurantId,
        source: "website",
        startAt,
        status: "pending",
        tableId: availableTable.id,
      },
      select: { id: true },
    });
  });
