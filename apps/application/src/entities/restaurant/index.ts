export {
  restaurantApi,
  restaurantQueryKeys,
  useMyRestaurantQuery,
  useRestaurantByDomain,
  useUpsertMyRestaurantMutation,
} from "./api";
export {
  applyRestaurantDraftPatch,
  buildDomainSlug,
  buildWorkHoursLabel,
  createRestaurantDraft,
  DEFAULT_GALLERY,
  DEFAULT_HERO_IMAGE,
  DEFAULT_MENU_HIGHLIGHTS,
  DEFAULT_REVIEWS,
  normalizeRestaurantUpsertPayload,
  toRestaurantUpsertPayload,
} from "./model/defaults";
export {
  restaurantValidationSectionSchema,
  validateFullRestaurantDraft,
  validateIdentitySection,
  validateOperationsSection,
  validateRestaurantDraftSection,
  validateSiteContentSection,
} from "./model/draft-validation";
export type {
  FullRestaurantValidationResult,
  RestaurantFieldErrors,
  RestaurantValidationResult,
  RestaurantValidationSection,
} from "./model/draft-validation";
export { getRestaurantSaveErrorMessage } from "./model/validation-errors";
export type {
  MenuItem,
  Restaurant,
  RestaurantMenuDraft,
  RestaurantReview,
  RestaurantReviewDraft,
  RestaurantTable,
  RestaurantUpsertPayload,
} from "./model/types";
