import { z } from "zod";

export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

export const MAX_IMAGE_UPLOAD_BYTES = 5 * 1024 * 1024;

export const successResponseSchema = z.object({
  success: z.literal(true),
});

export const restaurantSummarySchema = z.object({
  domain: z.string().trim().min(1),
  id: z.string().trim().min(1),
  name: z.string().trim().min(1),
});

export const apiErrorPayloadSchema = z.object({
  code: z.string().min(1).optional(),
  details: z.unknown().optional(),
  message: z.string().min(1),
  requestId: z.string().min(1).optional(),
});

export const apiErrorResponseSchema = z.object({
  error: apiErrorPayloadSchema,
});

export const uploadedImageResponseSchema = z.object({
  filename: z.string().min(1),
  mimeType: z.enum(ALLOWED_IMAGE_MIME_TYPES),
  size: z.number().int().positive(),
  url: z.url(),
});

export interface ApiResult<T> {
  data: T;
}

export type AllowedImageMimeType = (typeof ALLOWED_IMAGE_MIME_TYPES)[number];
export type ApiErrorPayload = z.infer<typeof apiErrorPayloadSchema>;
export type ApiErrorResponse = z.infer<typeof apiErrorResponseSchema>;
export type SuccessResponse = z.infer<typeof successResponseSchema>;
export type RestaurantSummary = z.infer<typeof restaurantSummarySchema>;
export type UploadedImageResponse = z.infer<typeof uploadedImageResponseSchema>;
