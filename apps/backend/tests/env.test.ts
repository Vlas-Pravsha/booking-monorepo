import { describe, expect, it } from "vitest";

import { parseEnvironment } from "../src/lib/env";

const VALID_BASE_ENV = {
  DATABASE_URL:
    "postgresql://booking:booking@localhost:5432/booking_system?schema=public",
  JWT_ACCESS_SECRET: "valid-access-secret-with-at-least-32-characters",
  JWT_REFRESH_SECRET: "valid-refresh-secret-with-at-least-32-characters",
};

describe("environment configuration", () => {
  it("parses valid PostgreSQL environment with defaults", () => {
    const parsed = parseEnvironment(VALID_BASE_ENV);

    expect(parsed.PORT).toBe(4000);
    expect(parsed.APP_BASE_URL).toBe("http://localhost:3000");
  });

  it("rejects legacy SQLite file URLs", () => {
    expect(() =>
      parseEnvironment({
        ...VALID_BASE_ENV,
        DATABASE_URL: "file:./prisma/dev.db",
      })
    ).toThrow("PostgreSQL connection URL");
  });
});
