import { Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";

import { errorHandler } from "./core/middlewares/error-handler";
import { requestIdMiddleware } from "./core/middlewares/request-id";
import { requestLoggerMiddleware } from "./core/middlewares/request-logger";
import type { AppPrismaClient, RequestContextVariables } from "./core/types";
import { withPrisma } from "./lib/prisma";
import { apiRoutes } from "./routes";
import { healthRoutes } from "./routes/health";
import { uploadPublicRoutes } from "./routes/uploads";

interface CreateAppOptions {
  prismaClient?: AppPrismaClient;
}

export const createApp = (options?: CreateAppOptions) => {
  const instance = new Hono<{
    Variables: RequestContextVariables;
  }>();

  instance.use("*", requestIdMiddleware);
  instance.use("*", requestLoggerMiddleware);

  if (options?.prismaClient) {
    const injectedPrisma = options.prismaClient;
    instance.use("*", async (c, next) => {
      c.set("prisma", injectedPrisma);
      await next();
    });
  } else {
    instance.use("*", withPrisma);
  }

  instance.use(
    "*",
    secureHeaders({ crossOriginResourcePolicy: "cross-origin" })
  );
  instance.use(
    "*",
    cors({
      allowHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
      allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      origin: "*",
    })
  );

  instance.get("/", (c) =>
    c.json({
      service: "booking-backend working",
      status: "ok",
    })
  );

  instance.route("/", healthRoutes);
  instance.route("/uploads", uploadPublicRoutes);
  instance.route("/api", apiRoutes);

  instance.notFound((c) =>
    c.json(
      {
        error: {
          code: "NOT_FOUND",
          message: "Route not found",
          requestId: c.get("requestId"),
        },
      },
      404
    )
  );

  instance.onError(errorHandler);

  return instance;
};

const app = createApp();

export default app;
