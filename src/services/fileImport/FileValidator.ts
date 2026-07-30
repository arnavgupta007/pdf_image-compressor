import type { SupportedImageFormat } from "./types";

const supportedExtensions = new Map<string, SupportedImageFormat>([
  ["jpg", "JPG"],
  ["jpeg", "JPEG"],
  ["png", "PNG"],
  ["webp", "WEBP"],
  ["bmp", "BMP"],
  ["tif", "TIFF"],
  ["tiff", "TIFF"],
]);

const supportedMimeTypes = new Map<string, SupportedImageFormat>([
  ["image/jpeg", "JPEG"],
  ["image/png", "PNG"],
  ["image/webp", "WEBP"],
  ["image/bmp", "BMP"],
  ["image/tiff", "TIFF"],
]);

export const acceptedImageTypes = Array.from(supportedExtensions.keys())
  .map((extension) => `.${extension}`)
  .join(",");

export function getFileFormat(file: File): SupportedImageFormat | null {
  const extension = file.name.split(".").pop()?.toLowerCase();
  const extensionFormat = extension ? supportedExtensions.get(extension) : null;

  if (extensionFormat) {
    return extensionFormat;
  }

  return supportedMimeTypes.get(file.type.toLowerCase()) ?? null;
}

export function getDuplicateKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

export function validateFileType(file: File) {
  const format = getFileFormat(file);

  if (!format) {
    return {
      format: null,
      error: `${file.name} is not a supported image format.`,
    };
  }

  return {
    format,
    error: null,
  };
}

