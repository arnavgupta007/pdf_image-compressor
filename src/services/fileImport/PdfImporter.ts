import { getDuplicateKey } from "./FileValidator";
import { readPdfMetadata } from "./PdfMetadataService";
import type { FileImportError, ImportedPdf } from "./types";

type ImportPdfFilesOptions = {
  existingPdfs: ImportedPdf[];
  files: File[];
};

export type ImportPdfFilesResult = {
  errors: FileImportError[];
  pdfs: ImportedPdf[];
};

function isPdf(file: File) {
  return (
    file.name.toLowerCase().endsWith(".pdf") ||
    file.type.toLowerCase() === "application/pdf"
  );
}

export async function importPdfFiles({
  existingPdfs,
  files,
}: ImportPdfFilesOptions): Promise<ImportPdfFilesResult> {
  const existingKeys = new Set(existingPdfs.map((pdf) => pdf.id));
  const importedPdfs: ImportedPdf[] = [];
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

    if (!isPdf(file)) {
      errors.push({
        id: crypto.randomUUID(),
        message: `${file.name} is not a PDF file.`,
      });
      continue;
    }

    try {
      importedPdfs.push(await readPdfMetadata(file, id));
      existingKeys.add(id);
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
    pdfs: importedPdfs,
  };
}

