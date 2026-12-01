import type {
  RestaurantFieldErrors,
  RestaurantUpsertPayload,
} from "@/entities/restaurant";

export interface RestaurantDraftSectionProps {
  draft: RestaurantUpsertPayload;
  errors?: RestaurantFieldErrors;
  onFieldTouch?: (fieldKey: string) => void;
  onPatch: (patch: Partial<RestaurantUpsertPayload>) => void;
  showValidationSummary?: boolean;
}
