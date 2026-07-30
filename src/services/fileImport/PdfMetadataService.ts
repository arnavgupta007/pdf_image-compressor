import { PDFDocument } from "pdf-lib";

import type { ImportedPdf } from "./types";

function readPdfVersion(bytes: Uint8Array) {
  const header = new TextDecoder("ascii").decode(bytes.slice(0, 16));
  const match = header.match(/%PDF-(\d\.\d)/);

  return match?.[1] ?? null;
}

function isProbablyPasswordProtected(bytes: Uint8Array) {
  const text = new TextDecoder("latin1").decode(bytes);

  return text.includes("/Encrypt");
}

export async function readPdfMetadata(file: File, id: string): Promise<ImportedPdf> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const version = readPdfVersion(bytes);
  const passwordProtected = isProbablyPasswordProtected(bytes);

  if (!version) {
    throw new Error(`${file.name} is not a readable PDF file.`);
  }

  if (passwordProtected) {
    return {
      file,
      id,
      name: file.name,
      pageCount: null,
      passwordProtected: true,
      size: file.size,
      version,
    };
  }

  try {
    const document = await PDFDocument.load(bytes);

    return {
      file,
      id,
      name: file.name,
      pageCount: document.getPageCount(),
      passwordProtected: false,
      size: file.size,
      version,
    };
  } catch {
    throw new Error(`${file.name} appears to be corrupted or unreadable.`);
  }
}

