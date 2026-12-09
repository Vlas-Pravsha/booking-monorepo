import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_UPLOAD_BYTES,
} from "@booking/contracts/shared";
import type { AllowedImageMimeType } from "@booking/contracts/shared";

import { ApiError } from "../../core/errors/api-error";

const SAFE_FILENAME_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(?:jpg|png|webp|avif)$/u;

const MIME_TO_EXTENSION: Record<AllowedImageMimeType, string> = {
  "image/avif": "avif",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const EXTENSION_TO_MIME: Record<string, AllowedImageMimeType> = {
  ".avif": "image/avif",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

const ALLOWED_MIME_SET = new Set<string>(ALLOWED_IMAGE_MIME_TYPES);

function resolveUploadDirectory(): string {
  return path.resolve(process.cwd(), "uploads");
}

function isAllowedMimeType(mimeType: string): mimeType is AllowedImageMimeType {
  return ALLOWED_MIME_SET.has(mimeType);
}

function matchesImageSignature(
  buffer: Buffer,
  mimeType: AllowedImageMimeType
): boolean {
  if (buffer.length < 12) {
    return false;
  }

  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }

  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }

  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }

  if (mimeType === "image/avif") {
    return buffer.subarray(4, 8).toString("ascii") === "ftyp";
  }

  return false;
}

export interface StoredImageFile {
  filename: string;
  mimeType: AllowedImageMimeType;
  size: number;
}

export async function saveUploadedImageFile(
  file: File
): Promise<StoredImageFile> {
  if (!isAllowedMimeType(file.type)) {
    throw ApiError.badRequest(
      "Підтримуються лише зображення у форматах JPG, PNG, WebP або AVIF."
    );
  }

  if (file.size <= 0) {
    throw ApiError.badRequest("Файл зображення порожній.");
  }

  if (file.size > MAX_IMAGE_UPLOAD_BYTES) {
    throw ApiError.badRequest(
      "Розмір зображення не повинен перевищувати 5 МБ."
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!matchesImageSignature(buffer, file.type)) {
    throw ApiError.badRequest(
      "Файл пошкоджено або його формат не відповідає зображенню."
    );
  }

  const extension = MIME_TO_EXTENSION[file.type];
  const filename = `${randomUUID()}.${extension}`;
  const uploadDir = resolveUploadDirectory();

  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, filename), buffer);

  return {
    filename,
    mimeType: file.type,
    size: buffer.length,
  };
}

export async function readUploadedImageFile(filename: string): Promise<{
  buffer: Buffer;
  mimeType: AllowedImageMimeType;
} | null> {
  if (!SAFE_FILENAME_REGEX.test(filename)) {
    return null;
  }

  const extension = path.extname(filename).toLowerCase();
  const mimeType = EXTENSION_TO_MIME[extension];

  if (!mimeType) {
    return null;
  }

  const filePath = path.join(resolveUploadDirectory(), filename);

  try {
    const buffer = await readFile(filePath);
    return { buffer, mimeType };
  } catch {
    return null;
  }
}
