"use client";

import { MessageSquareQuote, Trash2 } from "lucide-react";

import type {
  RestaurantFieldErrors,
  RestaurantReviewDraft,
} from "@/entities/restaurant";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";

import { useGuestReviewsController } from "../../model/use-site-content";
import {
  FieldValidationError,
  invalidControlClassName,
} from "../validation-feedback";
import { GuestReviewPreviewCards } from "./previews";
import { ReviewRatingSelector, SiteContentEditorPanel } from "./primitives";

interface GuestReviewsEditorProps {
  errors?: RestaurantFieldErrors;
  isEnabled: boolean;
  onEnabledChange: (isEnabled: boolean) => void;
  onFieldTouch?: (fieldKey: string) => void;
  onReviewsChange: (reviews: RestaurantReviewDraft[]) => void;
  reviews: RestaurantReviewDraft[];
}

export function GuestReviewsEditor({
  errors,
  isEnabled,
  onEnabledChange,
  onFieldTouch,
  onReviewsChange,
  reviews,
}: GuestReviewsEditorProps) {
  const { addReview, patchReview, removeReview } = useGuestReviewsController(
    reviews,
    onReviewsChange
  );
  const listError = errors?.reviews;

  return (
    <SiteContentEditorPanel
      title="Відгуки"
      icon={MessageSquareQuote}
      isEnabled={isEnabled}
      itemCount={reviews.length}
      countLabel="відгуків"
      description="Відгуки мають бути короткими й переконливими. Тут достатньо імені гостя, оцінки та самої цитати."
      emptyStateDescription="Секція відгуків прихована. Увімкніть її, коли будете готові додати соціальний доказ."
      onEnabledChange={onEnabledChange}
    >
      <GuestReviewPreviewCards reviews={reviews} />
      <FieldValidationError message={listError} />

      <div className="space-y-3">
        {reviews.map((review, index) => {
          const authorKey = `reviews.${String(index)}.author`;
          const textKey = `reviews.${String(index)}.text`;
          const ratingKey = `reviews.${String(index)}.rating`;
          const authorError = errors?.[authorKey];
          const textError = errors?.[textKey];
          const ratingError = errors?.[ratingKey];

          return (
            <div
              key={`${review.author}-${String(index)}`}
              className="border-border/60 bg-background/80 rounded-[1.5rem] border p-4"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">Відгук {index + 1}</p>
                  <p className="text-muted-foreground text-sm">
                    Один сильний абзац працює краще за довгий опис.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={`Видалити відгук ${String(index + 1)}`}
                  onClick={() => removeReview(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
                <div className="space-y-1.5">
                  <Input
                    aria-invalid={Boolean(authorError)}
                    className={cn(authorError && invalidControlClassName)}
                    value={review.author}
                    onBlur={() => onFieldTouch?.(authorKey)}
                    onChange={(event) =>
                      patchReview(index, { author: event.target.value })
                    }
                    placeholder="Ім'я гостя *"
                  />
                  <FieldValidationError message={authorError} />
                </div>
                <div className="space-y-1.5">
                  <ReviewRatingSelector
                    value={review.rating}
                    onChange={(nextValue) => {
                      onFieldTouch?.(ratingKey);
                      patchReview(index, { rating: nextValue });
                    }}
                  />
                  <FieldValidationError message={ratingError} />
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                <Textarea
                  aria-invalid={Boolean(textError)}
                  value={review.text}
                  onBlur={() => onFieldTouch?.(textKey)}
                  onChange={(event) =>
                    patchReview(index, { text: event.target.value })
                  }
                  placeholder="Що саме сподобалося гостю: атмосфера, сервіс, кухня чи зручність бронювання *"
                  className={cn(
                    "min-h-28",
                    textError && invalidControlClassName
                  )}
                />
                <FieldValidationError message={textError} />
              </div>
            </div>
          );
        })}

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={addReview}
        >
          <MessageSquareQuote className="mr-2 h-4 w-4" />
          Додати відгук
        </Button>
      </div>
    </SiteContentEditorPanel>
  );
}
