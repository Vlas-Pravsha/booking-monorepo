"use client";

import {
  ImageIcon,
  Link2,
  Loader2,
  Trash2,
  Upload,
  UtensilsCrossed,
} from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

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
import {
  FieldValidationError,
  invalidControlClassName,
} from "../validation-feedback";

interface ImageDropzoneProps {
  emptyTitle: string;
  error?: string;
  hint?: string;
  id: string;
  label: string;
  onBlur?: () => void;
  onChange: (value: string) => void;
  value: string;
  variant?: "cover" | "logo";
}

function getDropzoneSurfaceClass(isDragging: boolean, hasImage: boolean) {
  if (isDragging) {
    return "border-primary bg-primary/8 ring-primary/20 ring-2";
  }

  if (hasImage) {
    return "border-border/70 bg-muted/30";
  }

  return "border-border/80 bg-muted/25 hover:border-primary/40 hover:bg-muted/40 border-dashed";
}

function DropzoneFooterMessage({
  error,
  hint,
}: {
  error?: string;
  hint?: string;
}) {
  if (error) {
    return <FieldValidationError message={error} />;
  }

  if (hint) {
    return <p className="text-muted-foreground text-xs">{hint}</p>;
  }

  return null;
}

export function ImageDropzone({
  emptyTitle,
  error,
  hint,
  id,
  label,
  onBlur,
  onChange,
  value,
  variant = "cover",
}: ImageDropzoneProps) {
  const accessToken = useAuthAccessToken();
  const uploadMutation = useUploadImageMutation(accessToken);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [showUrlInput, setShowUrlInput] = React.useState(false);

  const trimmedUrl = value.trim();
  const isUploading = uploadMutation.isPending;

  const handleFileSelected = (file: File | undefined) => {
    if (!file) {
      return;
    }

    const validationError = validateImageFile(file);

    if (validationError) {
      toast.error(validationError);
      return;
    }

    onBlur?.();

    uploadMutation.mutate(file, {
      onError: (uploadError) => {
        toast.error(
          isApiError(uploadError)
            ? uploadError.message
            : "Не вдалося завантажити зображення. Спробуйте ще раз."
        );
      },
      onSuccess: (uploaded) => {
        onChange(uploaded.url);
        setShowUrlInput(false);
        toast.success("Фото успішно завантажено");
      },
    });
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const [file] = [...(event.target.files ?? [])];
    handleFileSelected(file);
    event.target.value = "";
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const [file] = [...(event.dataTransfer.files ?? [])];
    handleFileSelected(file);
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const isLogo = variant === "logo";

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-foreground text-sm font-medium">{label}</p>
        <button
          type="button"
          onClick={() => setShowUrlInput((current) => !current)}
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs transition-colors"
        >
          <Link2 className="h-3.5 w-3.5" />
          <span>{showUrlInput ? "Сховати посилання" : "Або посилання"}</span>
        </button>
      </div>

      <input
        ref={fileInputRef}
        id={`${id}-file`}
        type="file"
        accept={IMAGE_INPUT_ACCEPT}
        className="sr-only"
        disabled={isUploading}
        onChange={handleInputChange}
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "relative h-52 overflow-hidden rounded-2xl border transition-all sm:h-56",
          getDropzoneSurfaceClass(isDragging, Boolean(trimmedUrl)),
          error && invalidControlClassName
        )}
      >
        {trimmedUrl ? (
          <>
            <div
              className={cn(
                "absolute inset-0 bg-center bg-no-repeat",
                isLogo ? "m-6 bg-contain" : "bg-cover"
              )}
              style={{ backgroundImage: `url(${trimmedUrl})` }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
            <div className="relative flex h-full items-end justify-between gap-2 p-3">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                disabled={isUploading}
                onClick={openFilePicker}
                className="h-8 gap-1.5 rounded-xl bg-white/90 text-xs font-medium text-zinc-900 shadow-sm hover:bg-white"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Замінити</span>
              </Button>

              <Button
                type="button"
                size="icon"
                variant="secondary"
                disabled={isUploading}
                aria-label={`Видалити ${label.toLowerCase()}`}
                onClick={() => {
                  onBlur?.();
                  onChange("");
                }}
                className="h-8 w-8 rounded-xl bg-black/55 text-white hover:bg-red-600 hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </>
        ) : (
          <button
            type="button"
            disabled={isUploading}
            onClick={openFilePicker}
            className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center"
          >
            <div className="bg-background border-border/70 text-muted-foreground flex h-11 w-11 items-center justify-center rounded-xl border shadow-2xs">
              {isLogo ? (
                <UtensilsCrossed className="h-5 w-5" />
              ) : (
                <ImageIcon className="h-5 w-5" />
              )}
            </div>
            <div className="space-y-0.5">
              <p className="text-foreground text-xs font-medium">
                {emptyTitle}
              </p>
              <p className="text-muted-foreground text-[0.7rem]">
                Перетягніть файл або натисніть · JPG, PNG, WebP до 5 МБ
              </p>
            </div>
          </button>
        )}

        {isUploading ? (
          <div className="bg-background/85 absolute inset-0 flex flex-col items-center justify-center gap-2 backdrop-blur-xs">
            <Loader2 className="text-primary h-5 w-5 animate-spin" />
            <span className="text-foreground text-xs font-medium">
              Завантажуємо фото...
            </span>
          </div>
        ) : null}
      </div>

      {showUrlInput ? (
        <Input
          id={id}
          type="url"
          aria-label={`${label} (посилання)`}
          aria-invalid={Boolean(error)}
          className={cn(
            "h-9 rounded-xl text-xs",
            error && invalidControlClassName
          )}
          value={value}
          onBlur={onBlur}
          onChange={(event) => onChange(event.target.value)}
          placeholder="https://example.com/photo.jpg"
        />
      ) : null}

      <DropzoneFooterMessage error={error} hint={hint} />
    </div>
  );
}
