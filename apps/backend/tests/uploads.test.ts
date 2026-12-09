import { rm } from "node:fs/promises";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import type { AppPrismaClient } from "../src/core/types";
import { uploadRestaurantImage } from "../src/domains/upload/functions";
import { createApp } from "../src/index";

const VALID_PNG_BYTES = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49,
  0x48, 0x44, 0x52,
]);

const createdFiles: string[] = [];

afterEach(async () => {
  const filesToDelete = createdFiles.splice(0);

  await Promise.all(
    filesToDelete.map((filename) =>
      rm(path.resolve(process.cwd(), "uploads", filename), {
        force: true,
      })
    )
  );
});

describe("Image uploads domain and routes", () => {
  it("requires authentication on POST /api/uploads/image", async () => {
    const app = createApp({ prismaClient: {} as AppPrismaClient });
    const formData = new FormData();
    formData.append(
      "file",
      new File([VALID_PNG_BYTES], "photo.png", { type: "image/png" })
    );

    const response = await app.request("/api/uploads/image", {
      body: formData,
      method: "POST",
    });

    expect(response.status).toBe(401);
  });

  it("rejects unsupported mime types and spoofed file content", async () => {
    const textFile = new File(["not an image"], "script.txt", {
      type: "text/plain",
    });
    const spoofedPng = new File(["not really a png file"], "fake.png", {
      type: "image/png",
    });

    await expect(
      uploadRestaurantImage(textFile, "http://localhost:4000")
    ).rejects.toThrow("Підтримуються лише зображення");

    await expect(
      uploadRestaurantImage(spoofedPng, "http://localhost:4000")
    ).rejects.toThrow("Файл пошкоджено");
  });

  it("stores a valid PNG image and serves it at /uploads/:filename", async () => {
    const app = createApp({ prismaClient: {} as AppPrismaClient });
    const pngFile = new File([VALID_PNG_BYTES], "cover.png", {
      type: "image/png",
    });

    const uploaded = await uploadRestaurantImage(
      pngFile,
      "http://localhost:4000"
    );
    createdFiles.push(uploaded.filename);

    expect(uploaded.mimeType).toBe("image/png");
    expect(uploaded.size).toBe(VALID_PNG_BYTES.length);
    expect(uploaded.url).toBe(
      `http://localhost:4000/uploads/${uploaded.filename}`
    );

    const servedResponse = await app.request(`/uploads/${uploaded.filename}`);
    expect(servedResponse.status).toBe(200);
    expect(servedResponse.headers.get("content-type")).toBe("image/png");
    expect(servedResponse.headers.get("cross-origin-resource-policy")).toBe(
      "cross-origin"
    );

    const servedBytes = Buffer.from(await servedResponse.arrayBuffer());
    expect(servedBytes.equals(VALID_PNG_BYTES)).toBe(true);
  });

  it("blocks invalid filenames and path traversal on GET /uploads/:filename", async () => {
    const app = createApp({ prismaClient: {} as AppPrismaClient });

    const response = await app.request("/uploads/..%2Fpackage.json");
    expect(response.status).toBe(404);
  });
});
