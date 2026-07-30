import { getDuplicateKey, validateFileType } from "./FileValidator";
import { readImageMetadata } from "./ImageMetadataService";
import type { FileImportError, ImportedImage } from "./types";

type ImportFilesOptions = {
  existingImages: ImportedImage[];
  files: File[];
};

export type ImportFilesResult = {
  errors: FileImportError[];
  images: ImportedImage[];
};

export async function importImageFiles({
  existingImages,
  files,
}: ImportFilesOptions): Promise<ImportFilesResult> {
  const existingKeys = new Set(existingImages.map((image) => image.id));
  const importedImages: ImportedImage[] = [];
  const errors: FileImportError[] = [];

  for (const file of files) {
    const id = getDuplicateKey(file);

    if (existingKeys.has(id)) {
      errors.push({
        id: crypto.randomUUID(),
        message: `${file.name} was already added.`,
      });
      continue;
    }

    const validation = validateFileType(file);

    if (!validation.format) {
      errors.push({
        id: crypto.randomUUID(),
        message: validation.error,
      });
      continue;
    }

    try {
      const metadata = await readImageMetadata(file, validation.format);

      existingKeys.add(id);
      importedImages.push({
        ...metadata,
        file,
        id,
        name: file.name,
        size: file.size,
      });
    } catch (error) {
      errors.push({
        id: crypto.randomUUID(),
        message:
          error instanceof Error
            ? error.message
            : `${file.name} appears to be corrupted or unreadable.`,
      });
    }
  }

  return {
    errors,
    images: importedImages,
  };
}

