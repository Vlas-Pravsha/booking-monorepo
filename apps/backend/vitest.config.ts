import { defineConfig } from "vitest/config";

const DEFAULT_DB_URL =
  "postgresql://booking:booking@localhost:5432/booking_system?schema=public";

export default defineConfig({
  test: {
    env: {
      APP_BASE_URL: "http://localhost:3000",
      DATABASE_URL: process.env.DATABASE_URL ?? DEFAULT_DB_URL,
      JWT_ACCESS_SECRET:
        process.env.JWT_ACCESS_SECRET ??
        "dev-access-secret-must-be-at-least-32-chars",
      JWT_REFRESH_SECRET:
        process.env.JWT_REFRESH_SECRET ??
        "dev-refresh-secret-must-be-at-least-32-chars",
      LOG_LEVEL: "silent",
      NODE_ENV: "test",
    },
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
