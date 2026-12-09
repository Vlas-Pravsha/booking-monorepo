import type { UploadedImageResponse } from "@booking/contracts/shared";

import { ApiError } from "../../core/errors/api-error";
import { readUploadedImageFile, saveUploadedImageFile } from "./storage";

export async function uploadRestaurantImage(
  file: unknown,
  origin: string
): Promise<UploadedImageResponse> {
  if (!(file instanceof File)) {
    throw ApiError.badRequest("Оберіть файл зображення для завантаження.");
  }

  const stored = await saveUploadedImageFile(file);

  return {
    filename: stored.filename,
    mimeType: stored.mimeType,
    size: stored.size,
    url: `${origin}/uploads/${stored.filename}`,
  };
}

export async function getUploadedImage(filename: string) {
  const image = await readUploadedImageFile(filename);

  if (!image) {
    throw ApiError.notFound("Зображення не знайдено.");
  }

  return image;
}
