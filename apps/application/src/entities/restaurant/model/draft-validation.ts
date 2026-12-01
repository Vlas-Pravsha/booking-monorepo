import {
  restaurantIdentityInputSchema,
  restaurantOperationsInputSchema,
  restaurantSiteContentInputSchema,
} from "@booking/contracts/restaurant";
import type {
  RestaurantUpsertPayload,
  RestaurantValidationSection,
} from "@booking/contracts/restaurant";
import { z } from "zod";

export { restaurantValidationSectionSchema } from "@booking/contracts/restaurant";
export type { RestaurantValidationSection } from "@booking/contracts/restaurant";

export const restaurantFieldErrorsSchema = z.record(z.string(), z.string());
export type RestaurantFieldErrors = z.infer<typeof restaurantFieldErrorsSchema>;

export const restaurantValidationResultSchema = z.object({
  errors: restaurantFieldErrorsSchema,
  firstMessage: z.string().optional(),
  isValid: z.boolean(),
  issueCount: z.number().int().min(0),
});
export type RestaurantValidationResult = z.infer<
  typeof restaurantValidationResultSchema
>;

export const fullRestaurantValidationResultSchema = z.object({
  all: restaurantValidationResultSchema,
  bySection: z.object({
    content: restaurantValidationResultSchema,
    identity: restaurantValidationResultSchema,
    operations: restaurantValidationResultSchema,
  }),
});
export type FullRestaurantValidationResult = z.infer<
  typeof fullRestaurantValidationResultSchema
>;

function mapIssueToFieldEntry(
  issue: z.core.$ZodIssue
): [key: string, message: string] {
  const [rootSegment, secondSegment] = issue.path;

  if (rootSegment === "gallery" && typeof secondSegment === "number") {
    return ["gallery", `Рядок ${String(secondSegment + 1)}: ${issue.message}`];
  }

  if (rootSegment === "features" && typeof secondSegment === "number") {
    return ["features", `Рядок ${String(secondSegment + 1)}: ${issue.message}`];
  }

  return [issue.path.map(String).join("."), issue.message];
}

function finalizeValidationResult(
  errors: RestaurantFieldErrors
): RestaurantValidationResult {
  const messages = Object.values(errors);
  const [firstMessage] = messages;

  return {
    errors,
    firstMessage,
    isValid: messages.length === 0,
    issueCount: messages.length,
  };
}

function parseSchemaToValidationResult<TSchema extends z.ZodType>(
  schema: TSchema,
  input: unknown
): RestaurantValidationResult {
  const parsed = schema.safeParse(input);

  if (parsed.success) {
    return finalizeValidationResult({});
  }

  const errors: RestaurantFieldErrors = {};

  for (const issue of parsed.error.issues) {
    const [key, message] = mapIssueToFieldEntry(issue);

    if (key && !(key in errors)) {
      errors[key] = message;
    }
  }

  return finalizeValidationResult(errors);
}

function toSiteContentValidationInput(draft: RestaurantUpsertPayload) {
  const activeMenuHighlights = draft.showMenu
    ? draft.menuHighlights
    : draft.menuHighlights.filter(
        (item) =>
          item.name.trim().length > 0 ||
          item.description.trim().length > 0 ||
          item.price > 0
      );

  const activeReviews = draft.showReviews
    ? draft.reviews
    : draft.reviews.filter(
        (review) =>
          review.author.trim().length > 0 ||
          review.text.trim().length > 0 ||
          review.rating !== 5
      );

  return {
    gallery: draft.gallery.map((item) => item.trim()).filter(Boolean),
    menuHighlights: activeMenuHighlights,
    reviews: activeReviews,
    showGallery: draft.showGallery,
    showMenu: draft.showMenu,
    showReviews: draft.showReviews,
  };
}

export function validateIdentitySection(
  draft: RestaurantUpsertPayload
): RestaurantValidationResult {
  return parseSchemaToValidationResult(restaurantIdentityInputSchema, {
    ...draft,
    features: draft.features.map((item) => item.trim()).filter(Boolean),
  });
}

export function validateSiteContentSection(
  draft: RestaurantUpsertPayload
): RestaurantValidationResult {
  return parseSchemaToValidationResult(
    restaurantSiteContentInputSchema,
    toSiteContentValidationInput(draft)
  );
}

export function validateOperationsSection(
  draft: RestaurantUpsertPayload
): RestaurantValidationResult {
  return parseSchemaToValidationResult(restaurantOperationsInputSchema, draft);
}

export function validateRestaurantDraftSection(
  section: RestaurantValidationSection,
  draft: RestaurantUpsertPayload
): RestaurantValidationResult {
  if (section === "identity") {
    return validateIdentitySection(draft);
  }

  if (section === "content") {
    return validateSiteContentSection(draft);
  }

  return validateOperationsSection(draft);
}

export function validateFullRestaurantDraft(
  draft: RestaurantUpsertPayload
): FullRestaurantValidationResult {
  const identity = validateIdentitySection(draft);
  const content = validateSiteContentSection(draft);
  const operations = validateOperationsSection(draft);

  const combinedErrors: RestaurantFieldErrors = {
    ...identity.errors,
    ...content.errors,
    ...operations.errors,
  };

  return {
    all: finalizeValidationResult(combinedErrors),
    bySection: {
      content,
      identity,
      operations,
    },
  };
}
