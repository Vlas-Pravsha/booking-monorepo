import { zValidator } from "@hono/zod-validator";
import type { ValidationTargets } from "hono";
import type { z } from "zod";

import { ApiError } from "../errors/api-error";

export const validateRequest = <
  Target extends keyof ValidationTargets,
  Schema extends z.ZodType,
>(
  target: Target,
  schema: Schema
) =>
  zValidator(target, schema, (result) => {
    if (!result.success) {
      const [firstIssue] = result.error.issues;
      const fieldPath =
        firstIssue && firstIssue.path.length > 0
          ? firstIssue.path.map(String).join(".")
          : undefined;
      const issueMessage = firstIssue?.message ?? "Invalid request payload";
      const message = fieldPath
        ? `${fieldPath}: ${issueMessage}`
        : issueMessage;

      throw ApiError.badRequest(message, {
        issues: result.error.issues,
        target: result.target,
      });
    }
  });
