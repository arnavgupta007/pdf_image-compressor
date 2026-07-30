import {
  type ChangeEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { acceptedImageTypes } from "../../services/fileImport/FileValidator";
import { importImageFiles } from "../../services/fileImport/FileImporter";
import type {
  FileImportError,
  ImportedImage,
} from "../../services/fileImport/types";
import { Button, ImageIcon } from "../components";
import { formatFileSize } from "./formatters";
import { ImporterShell } from "./ImporterShell";
import { PreviewGrid } from "./PreviewGrid";
import { useFileDrop } from "./useFileDrop";

type ImageImporterProps = {
  actions?: ReactNode;
};

export function ImageImporter({ actions }: ImageImporterProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const imagesRef = useRef<ImportedImage[]>([]);
  const [images, setImages] = useState<ImportedImage[]>([]);
  const [errors, setErrors] = useState<FileImportError[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  const totalSize = useMemo(
    () => images.reduce((total, image) => total + image.size, 0),
    [images],
  );

  const addFiles = useCallback(
    async (files: File[]) => {
      if (files.length === 0) {
        return;
      }

      setIsLoading(true);
      setPendingCount(files.length);

      const result = await importImageFiles({
        existingImages: images,
        files,
      });

      setImages((currentImages) => [...currentImages, ...result.images]);
      setErrors(result.errors);
      setIsLoading(false);
      setPendingCount(0);
    },
    [images],
  );

  const handleBrowse = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    void addFiles(Array.from(event.target.files ?? []));
    event.target.value = "";
  };

  const { dragHandlers, isDragging } = useFileDrop({ onFiles: addFiles });

  const removeImage = (id: string) => {
    setImages((currentImages) => {
      const image = currentImages.find((item) => item.id === id);

      if (image?.previewUrl) {
        URL.revokeObjectURL(image.previewUrl);
      }

      return currentImages.filter((item) => item.id !== id);
    });
  };

  const clearImages = () => {
    images.forEach((image) => {
      if (image.previewUrl) {
        URL.revokeObjectURL(image.previewUrl);
      }
    });
    setImages([]);
    setErrors([]);
  };

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const files = Array.from(event.clipboardData?.files ?? []);

      if (files.length > 0) {
        void addFiles(files);
      }
    };

    window.addEventListener("paste", handlePaste);

    return () => window.removeEventListener("paste", handlePaste);
  }, [addFiles]);

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => {
        if (image.previewUrl) {
          URL.revokeObjectURL(image.previewUrl);
        }
      });
    };
  }, []);

  return (
    <ImporterShell isDragging={isDragging} {...dragHandlers}>
      <input
        accept={acceptedImageTypes}
        className="hidden"
        multiple
        onChange={handleInputChange}
        ref={inputRef}
        type="file"
      />

      <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Imported images</h2>
          <p className="mt-1 text-sm text-foreground-muted">
            {images.length} images · {formatFileSize(totalSize)} original size
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {actions}
          <Button onClick={handleBrowse}>Browse Files</Button>
          <Button
            disabled={images.length === 0}
            onClick={clearImages}
            variant="secondary"
          >
            Clear All
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="mt-5 rounded-2xl border border-border bg-surface-muted p-4">
          <div className="flex items-center justify-between text-sm text-foreground-muted">
            <span>Loading {pendingCount} files...</span>
            <span>Validating images</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-border">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-accent" />
          </div>
        </div>
      ) : null}

      {errors.length > 0 ? (
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200">
          <p className="font-medium">Some files were skipped</p>
          <ul className="mt-2 space-y-1">
            {errors.map((error) => (
              <li key={error.id}>{error.message}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {images.length === 0 && !isLoading ? (
        <div className="flex flex-1 items-center justify-center py-14">
          <div className="max-w-md text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[20px] border border-border bg-surface-muted text-foreground-muted">
              <ImageIcon className="h-9 w-9" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-foreground">
              Drop images anywhere here
            </h3>
            <p className="mt-3 text-sm leading-6 text-foreground-muted">
              Import JPG, JPEG, PNG, WEBP, BMP, or TIFF files. You can also
              browse files or paste an image from the clipboard with Ctrl+V.
            </p>
            <Button className="mt-6" onClick={handleBrowse} size="lg">
              Browse Files
            </Button>
          </div>
        </div>
      ) : (
        <PreviewGrid images={images} onRemove={removeImage} />
      )}
    </ImporterShell>
  );
}
