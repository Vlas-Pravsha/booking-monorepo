import { Hono } from "hono";

import {
  bookingStatusUpdateInputSchema,
  customerUpdateInputSchema,
  entityIdParamsSchema,
  tableStatusOverrideUpdateInputSchema,
} from "../contracts";
import { authenticate } from "../core/middlewares/auth";
import { validateRequest } from "../core/middlewares/validate";
import type { RequestContextVariables } from "../core/types";
import {
  getAdminBookings,
  getAdminCustomers,
  getAdminTables,
  updateAdminBookingStatus,
  updateAdminCustomer,
  updateAdminTableStatusOverride,
} from "../domains/admin/functions";

export const adminRoutes = new Hono<{
  Variables: RequestContextVariables;
}>();

adminRoutes.use("*", authenticate);

adminRoutes.get("/bookings", async (c) => {
  const prisma = c.get("prisma");
  const auth = c.get("auth");
  const result = await getAdminBookings(prisma, auth.userId);

  return c.json({
    data: result,
  });
});

adminRoutes.patch(
  "/bookings/:id/status",
  validateRequest("param", entityIdParamsSchema),
  validateRequest("json", bookingStatusUpdateInputSchema),
  async (c) => {
    const prisma = c.get("prisma");
    const auth = c.get("auth");
    const { id } = c.req.valid("param");
    const payload = c.req.valid("json");
    const result = await updateAdminBookingStatus(
      prisma,
      auth.userId,
      id,
      payload
    );

    return c.json({
      data: result,
    });
  }
);

adminRoutes.get("/customers", async (c) => {
  const prisma = c.get("prisma");
  const auth = c.get("auth");
  const result = await getAdminCustomers(prisma, auth.userId);

  return c.json({
    data: result,
  });
});

adminRoutes.patch(
  "/customers/:id",
  validateRequest("param", entityIdParamsSchema),
  validateRequest("json", customerUpdateInputSchema),
  async (c) => {
    const prisma = c.get("prisma");
    const auth = c.get("auth");
    const { id } = c.req.valid("param");
    const payload = c.req.valid("json");
    const result = await updateAdminCustomer(prisma, auth.userId, id, payload);

    return c.json({
      data: result,
    });
  }
);

adminRoutes.get("/tables", async (c) => {
  const prisma = c.get("prisma");
  const auth = c.get("auth");
  const result = await getAdminTables(prisma, auth.userId);

  return c.json({
    data: result,
  });
});

adminRoutes.patch(
  "/tables/:id/status",
  validateRequest("param", entityIdParamsSchema),
  validateRequest("json", tableStatusOverrideUpdateInputSchema),
  async (c) => {
    const prisma = c.get("prisma");
    const auth = c.get("auth");
    const { id } = c.req.valid("param");
    const payload = c.req.valid("json");
    const result = await updateAdminTableStatusOverride(
      prisma,
      auth.userId,
      id,
      payload
    );

    return c.json({
      data: result,
    });
  }
);
