"use client";

import { useMutation } from "@tanstack/react-query";

import { uploadImageFile } from "@/shared/api";

export function useUploadImageMutation(accessToken: string | null) {
  return useMutation({
    mutationFn: (file: File) => {
      if (!accessToken) {
        throw new Error("Потрібна авторизація для завантаження фото.");
      }

      return uploadImageFile(file, accessToken);
    },
  });
}
