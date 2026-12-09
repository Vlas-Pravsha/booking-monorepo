"use client";

import { ImagePlus, Link2, Loader2, Plus, Trash2, Upload } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import type { RestaurantFieldErrors } from "@/entities/restaurant";
import { useAuthAccessToken } from "@/features/auth/session";
import {
  IMAGE_INPUT_ACCEPT,
  isApiError,
  validateImageFile,
} from "@/shared/api";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import { useUploadImageMutation } from "../../api/use-upload-image";
import { FieldValidationError } from "../validation-feedback";
import { SiteContentEditorPanel } from "./primitives";

const MAX_GALLERY_IMAGES = 12;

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
  const accessToken = useAuthAccessToken();
  const uploadMutation = useUploadImageMutation(accessToken);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [showUrlInput, setShowUrlInput] = React.useState(false);
  const [urlDraft, setUrlDraft] = React.useState("");
  const [uploadingCount, setUploadingCount] = React.useState(0);

  const galleryError = errors?.gallery;
  const remainingSlots = Math.max(
    0,
    MAX_GALLERY_IMAGES - galleryImageUrls.length
  );
  const isUploading = uploadingCount > 0;

  const handleUploadFiles = async (files: File[]) => {
    if (files.length === 0) {
      return;
    }

    if (remainingSlots <= 0) {
      toast.error(`У галереї може бути максимум ${MAX_GALLERY_IMAGES} фото.`);
      return;
    }

    const filesToProcess = files.slice(0, remainingSlots);

    if (files.length > remainingSlots) {
      toast.info(
        `Додамо перші ${remainingSlots} фото (ліміт галереї — ${MAX_GALLERY_IMAGES}).`
      );
    }

    onFieldTouch?.("gallery");

    const validFiles: File[] = [];

    for (const file of filesToProcess) {
      const validationError = validateImageFile(file);

      if (validationError) {
        toast.error(`${file.name}: ${validationError}`);
      } else {
        validFiles.push(file);
      }
    }

    if (validFiles.length === 0) {
      return;
    }

    setUploadingCount(validFiles.length);

    const results = await Promise.allSettled(
      validFiles.map((file) => uploadMutation.mutateAsync(file))
    );

    const uploadedUrls: string[] = [];

    for (const [index, result] of results.entries()) {
      if (result.status === "fulfilled") {
        uploadedUrls.push(result.value.url);
      } else {
        const failedFile = validFiles[index];
        toast.error(
          isApiError(result.reason)
            ? result.reason.message
            : `Не вдалося завантажити ${failedFile?.name ?? "файл"}.`
        );
      }
    }

    setUploadingCount(0);

    if (uploadedUrls.length > 0) {
      onGalleryImageUrlsChange([...galleryImageUrls, ...uploadedUrls]);
      toast.success(
        uploadedUrls.length === 1
          ? "Фото додано в галерею"
          : `Додано ${uploadedUrls.length} фото в галерею`
      );
    }
  };

  const handleFileInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = [...(event.target.files ?? [])];
    event.target.value = "";
    void handleUploadFiles(files);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const files = [...(event.dataTransfer.files ?? [])];
    void handleUploadFiles(files);
  };

  const handleAddUrl = () => {
    const trimmed = urlDraft.trim();

    if (!trimmed) {
      return;
    }

    if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
      toast.error("Посилання має починатися з https:// або http://");
      return;
    }

    if (remainingSlots <= 0) {
      toast.error(`У галереї може бути максимум ${MAX_GALLERY_IMAGES} фото.`);
      return;
    }

    onFieldTouch?.("gallery");
    onGalleryImageUrlsChange([...galleryImageUrls, trimmed]);
    setUrlDraft("");
  };

  const handleRemoveImage = (targetIndex: number) => {
    onFieldTouch?.("gallery");
    onGalleryImageUrlsChange(
      galleryImageUrls.filter((_, index) => index !== targetIndex)
    );
  };

  return (
    <SiteContentEditorPanel
      title="Галерея"
      icon={ImagePlus}
      isEnabled={isEnabled}
      itemCount={galleryImageUrls.length}
      countLabel="фото"
      description="Завантажте 4–6 атмосферних фото інтер'єру, залу та страв прямо з комп'ютера."
      emptyStateDescription="Секція галереї прихована. Увімкніть перемикач, коли будете готові показати простір закладу."
      onEnabledChange={onEnabledChange}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={IMAGE_INPUT_ACCEPT}
        className="sr-only"
        disabled={isUploading || remainingSlots <= 0}
        onChange={handleFileInputChange}
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "rounded-2xl border border-dashed p-5 text-center transition-all",
          isDragging
            ? "border-primary bg-primary/8 ring-primary/20 ring-2"
            : "border-border/80 bg-muted/20 hover:border-primary/40"
        )}
      >
        <div className="flex flex-col items-center gap-2.5">
          <div className="bg-background border-border/70 text-muted-foreground flex h-11 w-11 items-center justify-center rounded-xl border shadow-2xs">
            {isUploading ? (
              <Loader2 className="text-primary h-5 w-5 animate-spin" />
            ) : (
              <Upload className="h-5 w-5" />
            )}
          </div>

          <div className="space-y-0.5">
            <p className="text-foreground text-sm font-medium">
              {isUploading
                ? `Завантажуємо фото (залишилось ${uploadingCount})...`
                : "Перетягніть фотографії сюди або оберіть на комп'ютері"}
            </p>
            <p className="text-muted-foreground text-xs">
              Можна обрати кілька файлів одразу · JPG, PNG, WebP до 5 МБ · до{" "}
              {MAX_GALLERY_IMAGES} фото
            </p>
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={isUploading || remainingSlots <= 0}
              onClick={() => fileInputRef.current?.click()}
              className="h-9 gap-1.5 rounded-xl px-4"
            >
              <Plus className="h-4 w-4" />
              <span>Обрати фото</span>
            </Button>

            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setShowUrlInput((current) => !current)}
              className="text-muted-foreground h-9 gap-1.5 rounded-xl px-3 text-xs"
            >
              <Link2 className="h-3.5 w-3.5" />
              <span>
                {showUrlInput ? "Сховати поле" : "Додати за посиланням"}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {showUrlInput ? (
        <div className="flex gap-2">
          <Input
            type="url"
            value={urlDraft}
            onChange={(event) => setUrlDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleAddUrl();
              }
            }}
            placeholder="https://example.com/interior.jpg"
            className="h-9 rounded-xl text-sm"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!urlDraft.trim() || remainingSlots <= 0}
            onClick={handleAddUrl}
            className="h-9 shrink-0 rounded-xl px-3"
          >
            Додати
          </Button>
        </div>
      ) : null}

      <FieldValidationError id="gallery-urls-error" message={galleryError} />

      {galleryImageUrls.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {galleryImageUrls.map((imageUrl, index) => (
            <div
              key={`${imageUrl}-${String(index)}`}
              className="group border-border/70 bg-muted relative aspect-4/3 overflow-hidden rounded-2xl border"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundImage: `url(${imageUrl})` }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/20" />

              <div className="relative flex h-full flex-col justify-between p-2.5">
                <div className="flex items-start justify-between gap-2">
                  {index === 0 ? (
                    <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[0.7rem] font-semibold text-zinc-900">
                      Головне фото
                    </span>
                  ) : (
                    <span className="rounded-full bg-black/45 px-2 py-0.5 text-[0.7rem] font-medium text-white backdrop-blur-xs">
                      #{index + 1}
                    </span>
                  )}

                  <Button
                    type="button"
                    size="icon"
                    variant="secondary"
                    aria-label={`Видалити фото ${String(index + 1)}`}
                    onClick={() => handleRemoveImage(index)}
                    className="h-7 w-7 rounded-lg bg-black/55 text-white hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </SiteContentEditorPanel>
  );
}
