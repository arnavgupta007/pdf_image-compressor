export type SupportedImageFormat =
  | "JPG"
  | "JPEG"
  | "PNG"
  | "WEBP"
  | "BMP"
  | "TIFF";

export type ImageMetadata = {
  format: SupportedImageFormat;
  width: number;
  height: number;
  previewUrl?: string;
};

export type ImportedImage = ImageMetadata & {
  id: string;
  file: File;
  name: string;
  size: number;
};

export type ImportedPdf = {
  file: File;
  id: string;
  name: string;
  pageCount: number | null;
  passwordProtected: boolean;
  size: number;
  version: string | null;
};

export type FileImportError = {
  id: string;
  message: string;
};
