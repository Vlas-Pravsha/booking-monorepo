import { Hono } from "hono";

import {
  forgotPasswordInputSchema,
  loginInputSchema,
  refreshTokenInputSchema,
  registerInputSchema,
  resetPasswordInputSchema,
} from "../contracts/zod/auth";
import { authenticate } from "../core/middlewares/auth";
import { validateRequest } from "../core/middlewares/validate";
import type { RequestContextVariables } from "../core/types";
import {
  getCurrentUser,
  loginUser,
  logoutWithRefreshToken,
  requestPasswordRecovery,
  refreshSession,
  registerUser,
  resetPasswordRecovery,
} from "../domains/user/functions";
import { readRequestMeta } from "../lib/http/request-meta";

export const authRoutes = new Hono<{
  Variables: RequestContextVariables;
}>();

authRoutes.post(
  "/register",
  validateRequest("json", registerInputSchema),
  async (c) => {
    const prisma = c.get("prisma");
    const payload = c.req.valid("json");
    const meta = readRequestMeta(c);
    const result = await registerUser(prisma, payload, meta);

    return c.json({ data: result }, 201);
  }
);

authRoutes.post(
  "/login",
  validateRequest("json", loginInputSchema),
  async (c) => {
    const prisma = c.get("prisma");
    const payload = c.req.valid("json");
    const meta = readRequestMeta(c);
    const result = await loginUser(prisma, payload, meta);

    return c.json({
      data: result,
    });
  }
);

authRoutes.post(
  "/refresh",
  validateRequest("json", refreshTokenInputSchema),
  async (c) => {
    const prisma = c.get("prisma");
    const payload = c.req.valid("json");
    const meta = readRequestMeta(c);
    const result = await refreshSession(prisma, payload.refreshToken, meta);

    return c.json({ data: result });
  }
);

authRoutes.post(
  "/forgot-password",
  validateRequest("json", forgotPasswordInputSchema),
  async (c) => {
    const prisma = c.get("prisma");
    const payload = c.req.valid("json");
    const result = await requestPasswordRecovery(prisma, payload);

    return c.json({ data: result });
  }
);

authRoutes.post(
  "/reset-password",
  validateRequest("json", resetPasswordInputSchema),
  async (c) => {
    const prisma = c.get("prisma");
    const payload = c.req.valid("json");
    const result = await resetPasswordRecovery(prisma, payload);

    return c.json({ data: result });
  }
);

authRoutes.post(
  "/logout",
  validateRequest("json", refreshTokenInputSchema),
  async (c) => {
    const prisma = c.get("prisma");
    const payload = c.req.valid("json");

    await logoutWithRefreshToken(prisma, payload.refreshToken);

    return c.json({
      data: { success: true },
    });
  }
);

authRoutes.get("/me", authenticate, async (c) => {
  const prisma = c.get("prisma");
  const auth = c.get("auth");
  const result = await getCurrentUser(prisma, auth.userId);

  return c.json({ data: result });
});
