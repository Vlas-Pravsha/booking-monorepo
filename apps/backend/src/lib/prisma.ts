import { PrismaPg } from "@prisma/adapter-pg";
import type { MiddlewareHandler } from "hono";

import type { RequestContextVariables } from "../core/types";
import { PrismaClient } from "../generated/prisma/client.js";
import { env } from "./env";

const globalForPrisma = globalThis as {
  prisma?: PrismaClient;
};

export const createPrismaClient = (
  connectionString: string = env.DATABASE_URL
): PrismaClient => {
  const adapter = new PrismaPg({ connectionString });

  return new PrismaClient({ adapter });
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export const withPrisma: MiddlewareHandler<{
  Variables: RequestContextVariables;
}> = async (c, next) => {
  if (!c.get("prisma")) {
    c.set("prisma", prisma);
  }

  await next();
};
