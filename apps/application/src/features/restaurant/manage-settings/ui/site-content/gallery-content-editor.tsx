"use client";

import { ImagePlus } from "lucide-react";

import type { RestaurantFieldErrors } from "@/entities/restaurant";
import { cn } from "@/shared/lib/utils";
import { Textarea } from "@/shared/ui/textarea";

import { parseGalleryImageUrls } from "../../model/use-site-content";
import {
  FieldValidationError,
  invalidControlClassName,
} from "../validation-feedback";
import { GalleryPreviewGrid } from "./previews";
import { SiteContentEditorPanel } from "./primitives";

interface GalleryContentEditorProps {
  errors?: RestaurantFieldErrors;
  galleryImageUrls: string[];
  isEnabled: boolean;
  onEnabledChange: (isEnabled: boolean) => void;
  onFieldTouch?: (fieldKey: string) => void;
  onGalleryImageUrlsChange: (galleryImageUrls: string[]) => void;
}

export function GalleryContentEditor({
  errors,
  galleryImageUrls,
  isEnabled,
  onEnabledChange,
  onFieldTouch,
  onGalleryImageUrlsChange,
}: GalleryContentEditorProps) {
  const galleryError = errors?.gallery;

  return (
    <SiteContentEditorPanel
      title="Галерея"
      icon={ImagePlus}
      isEnabled={isEnabled}
      itemCount={galleryImageUrls.length}
      countLabel="фото"
      description="Кілька вдалих кадрів продають атмосферу краще за довгий текст. Додайте по одному URL на рядок, і галерея одразу оновиться."
      emptyStateDescription="Секція галереї прихована. Увімкніть перемикач, коли будете готові показати простір ресторану."
      onEnabledChange={onEnabledChange}
    >
      <GalleryPreviewGrid galleryImageUrls={galleryImageUrls} />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-2">
          <p className="text-sm font-medium">
            URL фотографій
            <span className="text-danger ml-1">*</span>
          </p>
          <Textarea
            aria-invalid={Boolean(galleryError)}
            aria-describedby={galleryError ? "gallery-urls-error" : undefined}
            value={galleryImageUrls.join("\n")}
            onBlur={() => onFieldTouch?.("gallery")}
            onChange={(event) =>
              onGalleryImageUrlsChange(
                parseGalleryImageUrls(event.target.value)
              )
            }
            placeholder={"https://...\nhttps://...\nhttps://..."}
            className={cn(
              "min-h-44 resize-y",
              galleryError && invalidControlClassName
            )}
          />
          <FieldValidationError
            id="gallery-urls-error"
            message={galleryError}
          />
        </div>
        <div className="border-border/60 bg-muted/20 rounded-[1.5rem] border p-4">
          <p className="font-medium">Порада</p>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            Найкраще працює 4-6 зображень одного стилю: фасад, зал, сервіс,
            деталі інтер&apos;єру та страви.
          </p>
        </div>
      </div>
    </SiteContentEditorPanel>
  );
}
