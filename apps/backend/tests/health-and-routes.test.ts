import { describe, expect, it } from "vitest";

import type { AppPrismaClient } from "../src/core/types";
import { createApp } from "../src/index";

const buildAppWithMockPrisma = (mockPrisma: Partial<AppPrismaClient>) =>
  createApp({ prismaClient: mockPrisma as AppPrismaClient });

describe("HTTP health probes and API envelopes", () => {
  it("returns liveness status on /health and /healthz", async () => {
    const app = buildAppWithMockPrisma({});

    const healthRes = await app.request("/health");
    const healthzRes = await app.request("/healthz");

    expect(healthRes.status).toBe(200);
    expect(await healthRes.json()).toEqual({ status: "ok" });
    expect(healthzRes.status).toBe(200);
    expect(await healthzRes.json()).toEqual({ status: "ok" });
  });

  it("returns 200 on /ready when PostgreSQL query succeeds", async () => {
    const app = buildAppWithMockPrisma({
      $queryRaw: (() =>
        Promise.resolve([{ "?column?": 1 }])) as AppPrismaClient["$queryRaw"],
    });

    const response = await app.request("/ready");
    const payload = (await response.json()) as {
      services: { db: { status: string } };
      status: string;
    };

    expect(response.status).toBe(200);
    expect(payload.status).toBe("ok");
    expect(payload.services.db.status).toBe("ok");
  });

  it("returns 503 on /ready when PostgreSQL is unreachable", async () => {
    const app = buildAppWithMockPrisma({
      $queryRaw: (() =>
        Promise.reject(
          new Error("Connection refused")
        )) as AppPrismaClient["$queryRaw"],
    });

    const response = await app.request("/ready");
    const payload = (await response.json()) as {
      services: { db: { status: string } };
      status: string;
    };

    expect(response.status).toBe(503);
    expect(payload.status).toBe("error");
    expect(payload.services.db.status).toBe("error");
  });

  it("returns normalized 404 error payload for unknown routes", async () => {
    const app = buildAppWithMockPrisma({});

    const response = await app.request("/api/unknown-endpoint");
    const payload = (await response.json()) as {
      error: { code: string; requestId: string };
    };

    expect(response.status).toBe(404);
    expect(payload.error.code).toBe("NOT_FOUND");
    expect(payload.error.requestId).toBeTruthy();
  });

  it("validates public contact request payload with shared Zod contracts", async () => {
    const app = buildAppWithMockPrisma({});

    const response = await app.request("/api/public/contact-requests", {
      body: JSON.stringify({ email: "not-an-email", name: "" }),
      headers: { "Content-Type": "application/json" },
      method: "POST",
    });

    expect(response.status).toBe(400);
  });
});
