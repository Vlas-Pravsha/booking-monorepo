import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_UPLOAD_BYTES,
} from "@booking/contracts/shared";
import type { UploadedImageResponse } from "@booking/contracts/shared";

import { getAuthHeaders } from "./auth";
import { apiRequest } from "./client";
import type { ApiResult } from "./types";

const ALLOWED_MIME_SET = new Set<string>(ALLOWED_IMAGE_MIME_TYPES);

export const IMAGE_INPUT_ACCEPT = ALLOWED_IMAGE_MIME_TYPES.join(",");

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_MIME_SET.has(file.type)) {
    return "Оберіть зображення у форматі JPG, PNG, WebP або AVIF.";
  }

  if (file.size <= 0) {
    return "Обраний файл порожній.";
  }

  if (file.size > MAX_IMAGE_UPLOAD_BYTES) {
    return "Розмір файлу перевищує 5 МБ. Оберіть менше зображення.";
  }

  return null;
}

export async function uploadImageFile(
  file: File,
  accessToken: string
): Promise<UploadedImageResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await apiRequest<ApiResult<UploadedImageResponse>>(
    "/api/uploads/image",
    {
      body: formData,
      headers: getAuthHeaders({ accessToken }),
      method: "POST",
    }
  );

  return response.data;
}
