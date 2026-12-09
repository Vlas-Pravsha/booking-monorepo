import { Hono } from "hono";

import { authenticate } from "../core/middlewares/auth";
import type { RequestContextVariables } from "../core/types";
import {
  getUploadedImage,
  uploadRestaurantImage,
} from "../domains/upload/functions";

export const uploadApiRoutes = new Hono<{
  Variables: RequestContextVariables;
}>();

uploadApiRoutes.post("/image", authenticate, async (c) => {
  const body = await c.req.parseBody();
  const { origin } = new URL(c.req.url);
  const uploaded = await uploadRestaurantImage(body.file, origin);

  return c.json({ data: uploaded }, 201);
});

export const uploadPublicRoutes = new Hono<{
  Variables: RequestContextVariables;
}>();

uploadPublicRoutes.get("/:filename", async (c) => {
  const filename = c.req.param("filename");
  const { buffer, mimeType } = await getUploadedImage(filename);

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": mimeType,
      "Cross-Origin-Resource-Policy": "cross-origin",
    },
    status: 200,
  });
});
