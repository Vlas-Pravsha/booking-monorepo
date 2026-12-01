import { ZodError } from "zod";

import { isApiError } from "@/shared/api";

export function getRestaurantSaveErrorMessage(
  error: unknown,
  fallbackMessage: string
): string {
  if (error instanceof ZodError) {
    const [firstIssue] = error.issues;

    return firstIssue?.message ?? fallbackMessage;
  }

  if (isApiError(error)) {
    if (error.status === 401) {
      return "Сесія завершилась. Увійдіть у кабінет повторно та спробуйте ще раз.";
    }

    return error.message || fallbackMessage;
  }

  if (error instanceof TypeError) {
    return "Не вдалося з'єднатися з сервером. Перевірте, чи запущений бекенд.";
  }

  return fallbackMessage;
}
