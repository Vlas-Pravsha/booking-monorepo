export type {
  ApiErrorPayload,
  ApiErrorResponse,
  ApiResult,
} from "@booking/contracts/shared";

export interface PaginatedResult<T> {
  items: T[];
  total: number;
}
