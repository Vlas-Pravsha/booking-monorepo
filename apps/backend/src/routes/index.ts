import { Hono } from "hono";

import type { RequestContextVariables } from "../core/types";
import { adminRoutes } from "./admin";
import { authRoutes } from "./auth";
import { publicRoutes } from "./public";
import { restaurantRoutes } from "./restaurants";
import { uploadApiRoutes } from "./uploads";

export const apiRoutes = new Hono<{
  Variables: RequestContextVariables;
}>();

apiRoutes.route("/admin", adminRoutes);
apiRoutes.route("/auth", authRoutes);
apiRoutes.route("/public", publicRoutes);
apiRoutes.route("/restaurants", restaurantRoutes);
apiRoutes.route("/uploads", uploadApiRoutes);
